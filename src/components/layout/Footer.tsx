import React, { useState, useEffect } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants/portfolio';

export const Footer: React.FC = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-transparent dark:bg-transparent border-t border-gray-100 dark:border-gray-800/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand & Copyright */}
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
          <a href="#home" className="text-xl font-bold font-heading text-gray-950 dark:text-white">
            A<span className="text-blue-600 font-extrabold">/.</span>
          </a>
          <span>© 2026 Ayush. All rights reserved.</span>
        </div>

        {/* Center: Built with badge */}
        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          <span>Crafted with code, creativity, and curiosity.</span>
        </div>

        {/* Right: Quick Social Links */}
        <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-gray-950 dark:hover:text-white transition-colors p-2 -m-2" title="GitHub">
            <Github className="w-4 h-4" />
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors p-2 -m-2" title="LinkedIn">
            <Linkedin className="w-4 h-4" />
          </a>
          {PERSONAL_INFO.leetcode && (
            <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors p-2 -m-2" title="LeetCode">
              <Code2 className="w-4 h-4" />
            </a>
          )}
          <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-blue-600 transition-colors p-2 -m-2" title="Email">
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Floating Back to Top Button (Matches Screenshots 1, 2, 3, 4 bottom right `↑`) */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-black dark:bg-white text-white dark:text-gray-950 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
          title="Back to top"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}
    </footer>
  );
};
