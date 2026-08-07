import React, { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants/portfolio';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Hello";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 220);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#f8fafc] dark:bg-[#0b0f17]">
      {/* Minimal background ambient glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute left-1/4 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 dark:bg-blue-500/10 blur-[140px]"></div>
      </div>

      {/* Far Left Vertical text (Desktop only - matches reference) */}
      <div className="hidden lg:flex flex-col justify-between absolute left-8 top-0 bottom-0 py-24 z-20 pointer-events-none">
        <div className="flex items-center gap-4 -rotate-90 origin-left translate-y-[180px]">
          <span className="text-xs tracking-[0.2em] text-gray-400 dark:text-gray-500 font-medium uppercase whitespace-nowrap">AI & Full Stack Engineer</span>
        </div>

        <div className="mt-auto flex flex-col gap-6 pointer-events-auto items-start">
          <span className="text-xs tracking-[0.2em] text-gray-400 dark:text-gray-500 font-medium -rotate-90 origin-left mb-6">2026</span>
          <a href="#about" className="text-xs tracking-[0.15em] font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white flex items-center gap-2 transition-colors uppercase group">
            Scroll down <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end min-h-[85vh]">

          {/* Main Content (Left - 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center pb-16 lg:pb-28 pt-8 lg:pt-0 lg:pl-10">

            {/* Cool Animated Glassmorphic Status Pill & Cyber Ring above Hello */}
            <div className="mb-4 sm:mb-6 select-none group w-fit animate-float-slow">
              <div className="relative inline-flex items-center gap-3.5 px-4.5 py-2.5 rounded-full bg-white/80 dark:bg-slate-900/85 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-blue-500/10 dark:shadow-blue-500/15 backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:border-blue-500/40 dark:hover:border-blue-400/50 hover:scale-[1.02] overflow-hidden">

                {/* Background Shimmer Sweep */}
                <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-blue-500/15 dark:via-blue-400/20 to-transparent -skew-x-12 animate-shimmer pointer-events-none"></div>

                {/* Animated Pulsing Status Dot */}
                <div className="relative flex items-center justify-center w-3 h-3">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-sm shadow-emerald-500/60"></span>
                </div>

                {/* Text & Tech Tagline */}
                <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-slate-800 dark:text-slate-200 uppercase">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Available For Hire</span>
                  <span className="text-gray-300 dark:text-gray-700">•</span>
                  <span className="text-gray-500 dark:text-gray-400 font-normal">AI & Full Stack</span>
                </div>

                {/* Rotating Cyber Mandala / Geometric Ring Icon */}
                <div className="relative flex items-center justify-center w-6 h-6 ml-0.5">
                  <svg viewBox="0 0 40 40" className="w-6 h-6 animate-spin text-blue-600 dark:text-blue-400 transition-transform duration-700 group-hover:rotate-180" style={{ animationDuration: '10s' }}>
                    <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.6" />
                    <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" fill="none" opacity="0.9" />
                    <polygon points="20,4 24,16 36,20 24,24 20,36 16,24 4,20 16,16" fill="currentColor" fillOpacity="0.25" />
                  </svg>
                  <svg viewBox="0 0 40 40" className="absolute w-6 h-6 animate-spin-reverse text-emerald-500 dark:text-amber-400 opacity-80">
                    <circle cx="20" cy="20" r="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.5 2" fill="none" />
                    <circle cx="20" cy="20" r="2.5" fill="currentColor" />
                  </svg>
                </div>

              </div>
            </div>

            {/* "Hello" Title (Primary Anchor matching reference aesthetic) */}
            <div className="relative mb-6 sm:mb-8 -ml-1 min-h-[9rem] sm:min-h-[12rem] flex items-center">
              <h1 className="text-8xl sm:text-[11rem] lg:text-[12.5rem] xl:text-[14.5rem] font-heading font-light tracking-tight text-gray-950 dark:text-white leading-none select-none">
                {displayText || fullText}
              </h1>
            </div>

            {/* Subtitle (Matches reference image: — It's Ayush...) */}
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 font-medium flex items-center gap-3">
              <span className="text-gray-400 dark:text-gray-500 font-light text-2xl sm:text-3xl">—</span>
              <span>It's {PERSONAL_INFO.name}, an AI & Full Stack Engineer</span>
            </p>

            {/* Mobile Scroll Down */}
            <div className="mt-12 lg:hidden">
              <a href="#about" className="text-xs tracking-[0.2em] font-semibold uppercase text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white flex items-center gap-2 transition-colors w-fit group">
                Scroll down <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Content (Enlarged Hero Portrait Image taking 7 Cols, matching reference screenshot) */}
          <div className="lg:col-span-7 relative h-[70vh] sm:h-[82vh] lg:h-[95vh] flex items-end justify-center lg:justify-end -mx-4 sm:mx-0 group cursor-pointer">
            
            {/* Minimal Ambient Blue Aura Glow behind Portrait on Hover */}
            <div className="absolute bottom-12 right-12 w-[420px] h-[420px] rounded-full bg-blue-500/0 dark:bg-blue-400/0 group-hover:bg-blue-500/15 dark:group-hover:bg-blue-400/20 blur-[100px] transition-all duration-700 pointer-events-none"></div>

            <div className="relative w-full h-full flex items-end justify-center lg:justify-end">
              <img
                src="https://i.ibb.co/xKW5gv5f/erasebg-transformed.png"
                alt={PERSONAL_INFO.name}
                className="w-auto h-full max-h-[90vh] sm:max-h-[98vh] lg:max-h-[105vh] object-contain object-bottom scale-125 sm:scale-145 lg:scale-[1.7] lg:translate-x-10 origin-bottom transition-all duration-700 ease-in-out cursor-pointer grayscale-[75%] contrast-[105%] group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-105 drop-shadow-2xl group-hover:drop-shadow-[0_20px_50px_rgba(37,99,235,0.35)] dark:group-hover:drop-shadow-[0_25px_55px_rgba(96,165,250,0.4)] group-hover:scale-[1.73] group-hover:-translate-y-1 pointer-events-auto"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

