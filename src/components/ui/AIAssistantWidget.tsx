import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, User, Copy, Check, ArrowRight, RefreshCw, MessageSquare, Terminal, ChevronDown, Cpu, Zap, ShieldCheck } from 'lucide-react';
import { marked } from 'marked';
import { generateDynamicChatGPTResponse, ARIA_SELF_BIO } from '@/constants/aiAssistantKnowledge';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface AIAssistantWidgetProps {
  isOpenExternal?: boolean;
  onCloseExternal?: () => void;
}

// Configure marked
marked.setOptions({
  gfm: true,
  breaks: true
});

const STARTER_PROMPTS = [
  "🤖 Tell me about yourself, Aria",
  "👨💻 Tell me about Ayush's background",
  "🗺️ How does LocalDeck work?",
  "💼 Is Ayush available for hiring or freelance?"
];

export const AIAssistantWidget: React.FC<AIAssistantWidgetProps> = ({
  isOpenExternal,
  onCloseExternal
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: "Hey there! I'm **Aria**, the AI assistant embedded in Ayush's portfolio. 😄\n\nHow can I help you today? Ask me anything about Ayush's Spring Boot & AI projects, technical skills, or hiring availability!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpenExternal !== undefined) {
      setIsOpen(isOpenExternal);
    }
  }, [isOpenExternal]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (onCloseExternal && !nextState) {
      onCloseExternal();
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      // Send full conversation history array to streaming backend
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: query,
          history: newMessages.map(m => ({ 
            role: m.sender === 'user' ? 'user' : 'assistant', 
            content: m.text 
          }))
        }),
      });

      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';

        // Handle streaming response token by token
        if (contentType.includes('text/event-stream') && response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();

          const assistantMessageId = `assistant-${Date.now()}`;
          const initialAssistantMessage: Message = {
            id: assistantMessageId,
            sender: 'assistant',
            text: '',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };

          setMessages((prev) => [...prev, initialAssistantMessage]);
          setIsLoading(false);

          let accumulatedText = '';
          let buffer = '';

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              const trimmedLine = line.trim();
              if (trimmedLine.startsWith('data: ')) {
                const dataStr = trimmedLine.replace(/^data:\s*/, '');
                if (dataStr === '[DONE]') break;
                try {
                  const parsed = JSON.parse(dataStr);
                  if (parsed.chunk) {
                    accumulatedText += parsed.chunk;
                    setMessages((prev) =>
                      prev.map((msg) =>
                        msg.id === assistantMessageId ? { ...msg, text: accumulatedText } : msg
                      )
                    );
                  }
                } catch (e) {
                  // Ignore JSON parse chunk errors
                }
              }
            }
          }
          return;
        }

        // Handle JSON response
        const data = await response.json();
        if (data.reply) {
          const assistantMessage: Message = {
            id: `assistant-${Date.now()}`,
            sender: 'assistant',
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages((prev) => [...prev, assistantMessage]);
          setIsLoading(false);
          return;
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        const fallbackText = errorData.reply || "Aria's having a moment — try again in a sec!";
        const assistantMessage: Message = {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsLoading(false);
        return;
      }
    } catch (err) {
      console.warn('API Endpoint unavailable, using fallback engine', err);
    }

    // Dynamic response engine fallback
    setTimeout(() => {
      const dynamicReply = generateDynamicChatGPTResponse(query, newMessages.map(m => ({ sender: m.sender, text: m.text })));
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: dynamicReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 300);
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Render parsed markdown safely with links targeted to target="_blank"
  const renderParsedMarkdown = (text: string) => {
    try {
      const rawHtml = marked.parse(text) as string;
      const formattedHtml = rawHtml.replace(
        /<a /g, 
        '<a target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 font-semibold underline hover:opacity-80 break-all" '
      );

      return (
        <div 
          className="prose dark:prose-invert prose-xs max-w-none text-xs sm:text-sm leading-relaxed space-y-1 text-slate-800 dark:text-slate-100"
          dangerouslySetInnerHTML={{ __html: formattedHtml }}
        />
      );
    } catch (err) {
      return <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed">{text}</p>;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Floating Aria Avatar Trigger Badge */}
      {!isOpen && (
        <button
          onClick={handleToggle}
          className="group relative inline-flex items-center gap-3 px-4.5 py-2.5 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-2xl shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all duration-300 border border-slate-800 dark:border-slate-200 cursor-pointer overflow-hidden"
        >
          {/* Custom Aria Holographic Avatar Logo */}
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white font-black text-xs shadow-md border border-white/30 shrink-0">
            <span>A</span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse" />
          </div>

          <div className="flex flex-col items-start text-left">
            <span className="text-xs font-bold tracking-wide flex items-center gap-1.5">
              <span>Ask Aria</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400 dark:text-purple-600" />
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
              Ayush's Executive AI
            </span>
          </div>
        </button>
      )}

      {/* Aria Chat Drawer Window */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[440px] h-[600px] max-h-[85vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Futuristic Aria Header */}
          <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white flex items-center justify-between shrink-0 relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-purple-500/10 blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3.5 relative z-10">
              {/* Aria Custom Futuristic Logo */}
              <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-purple-500/30">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-white font-extrabold text-sm tracking-tighter">
                  Aria
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse" />
              </div>

              <div>
                <h3 className="text-sm font-bold tracking-tight flex items-center gap-1.5 text-white">
                  <span>Aria</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                    Executive AI
                  </span>
                </h3>
                <p className="text-[11px] text-slate-300 font-medium">
                  Official Representative for Ayush
                </p>
              </div>
            </div>

            <button
              onClick={handleToggle}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer relative z-10"
              aria-label="Close Aria chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-slate-50/60 dark:bg-slate-950/50">
            
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shrink-0 text-xs font-black shadow-md">
                    A
                  </div>
                )}

                <div className={`relative max-w-[88%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-1 ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none shadow-md'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200/80 dark:border-slate-700/80 shadow-xs'
                }`}>
                  {msg.sender === 'user' ? (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  ) : (
                    <div>{renderParsedMarkdown(msg.text)}</div>
                  )}
                  
                  <div className={`flex items-center justify-between pt-1.5 text-[10px] ${
                    msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                  }`}>
                    <span>{msg.timestamp}</span>

                    {msg.sender === 'assistant' && (
                      <button
                        onClick={() => handleCopyMessage(msg.id, msg.text)}
                        className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors cursor-pointer ml-2"
                        title="Copy message"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shrink-0 text-xs font-black">
                  A
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-500 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-500" />
                  <span>Aria is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Starter Prompts */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">Suggested Questions:</span>
              <div className="flex flex-col gap-1.5">
                {STARTER_PROMPTS.map((promptText, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(promptText)}
                    className="text-left text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-slate-50 dark:hover:bg-slate-800 px-2.5 py-1.5 rounded-lg transition-colors truncate border border-slate-100 dark:border-slate-800 cursor-pointer"
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col gap-1.5 shrink-0"
          >
            {input.length > 350 && (
              <div className="flex justify-end px-1">
                <span className={`text-[10px] font-semibold ${input.length >= 500 ? 'text-red-500 font-bold' : 'text-slate-400'}`}>
                  {input.length}/500 chars
                </span>
              </div>
            )}
            
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Aria about Ayush's projects, stack, or hiring..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                aria-label="Send message to Aria"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>

        </div>
      )}

    </div>
  );
};
