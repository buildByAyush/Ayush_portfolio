import React, { useState, useEffect } from 'react';
import { Search, Command, X, ArrowRight, Sun, Moon, FileText, Briefcase, Code, User, Mail, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/constants/portfolio';
import { ThemeMode } from '@/hooks/useTheme';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleDarkMode: () => void;
  onOpenResume: () => void;
  isDarkMode: boolean;
  theme: ThemeMode;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onToggleDarkMode,
  onOpenResume,
  isDarkMode,
  theme,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
          setQuery('');
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (href: string) => {
    onClose();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = [
    { id: 'home', title: 'Go to Home', section: 'Navigation', icon: User, action: () => navigateTo('#home') },
    { id: 'about', title: 'Go to About Me', section: 'Navigation', icon: User, action: () => navigateTo('#about') },
    { id: 'projects', title: 'Go to Projects', section: 'Navigation', icon: Briefcase, action: () => navigateTo('#projects') },
    { id: 'experience', title: 'Go to Experience', section: 'Navigation', icon: Code, action: () => navigateTo('#experience') },
    { id: 'skills', title: 'Go to Skills', section: 'Navigation', icon: Code, action: () => navigateTo('#skills') },
    { id: 'achievements', title: 'Go to Achievements', section: 'Navigation', icon: Sparkles, action: () => navigateTo('#achievements') },
    { id: 'blog', title: 'Go to Blog', section: 'Navigation', icon: FileText, action: () => navigateTo('#blog') },
    { id: 'contact', title: 'Go to Contact', section: 'Navigation', icon: Mail, action: () => navigateTo('#contact') },
    { id: 'resume', title: 'View / Download Resume', section: 'Actions', icon: FileText, action: () => { onClose(); onOpenResume(); } },
    { id: 'theme', title: `Switch Theme (Current: ${theme})`, section: 'Actions', icon: theme === 'dark' ? Moon : Sun, action: () => { onToggleDarkMode(); onClose(); } },
  ];

  const projectItems = FEATURED_PROJECTS.map((p) => ({
    id: `proj-${p.id}`,
    title: `Project: ${p.title} (${p.category})`,
    section: 'Featured Projects',
    icon: Sparkles,
    action: () => navigateTo('#projects'),
  }));

  const allItems = [...actions, ...projectItems];
  const filtered = allItems.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-sm transition-all animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden space-y-2">
        
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-gray-100 dark:border-gray-800 gap-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-80 overflow-y-auto px-2 pb-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400">
              No matching commands or projects found.
            </div>
          ) : (
            filtered.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-xs text-gray-800 dark:text-gray-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400">
                    <span>{item.section}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="bg-gray-50 dark:bg-gray-950 px-4 py-2 border-t border-gray-100 dark:border-gray-800 text-[10px] text-gray-400 flex items-center justify-between">
          <span>Tip: Press <strong>ESC</strong> to exit</span>
          <span className="flex items-center gap-1"><Command className="w-3 h-3" /> <strong>Ctrl + K</strong></span>
        </div>
      </div>
    </div>
  );
};
