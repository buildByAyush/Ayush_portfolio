import React, { useState, useEffect } from 'react';
import { Download, Sun, Moon, Command, Menu, X, ArrowUpRight, Bot, Sparkles } from 'lucide-react';
import { ThemeMode } from '@/hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
  onOpenAIAssistant?: () => void;
  theme: ThemeMode;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onOpenResume,
  onOpenCommandPalette,
  onOpenAIAssistant,
  theme,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-[#0b0f17]/90 backdrop-blur-md shadow-xs border-b border-gray-100 dark:border-gray-800/60 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group flex items-center gap-1.5 text-2xl font-bold tracking-tight font-heading text-gray-950 dark:text-white"
        >
          <span className="text-gray-950 dark:text-white group-hover:text-blue-600 transition-colors">A</span>
          <span className="text-blue-600 font-extrabold">/.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.label.toLowerCase();
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative text-sm font-medium transition-all duration-300 hover:text-gray-950 dark:hover:text-white px-3 py-1.5 rounded-full hover:bg-gray-100/50 dark:hover:bg-white/5 hover:backdrop-blur-md hover:border hover:border-gray-200/50 dark:hover:border-white/10 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-transparent ${
                  isActive
                    ? 'text-gray-950 dark:text-white font-semibold'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gray-950 dark:bg-white rounded-full transition-all" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Ask Aria Pill Button */}
          {onOpenAIAssistant && (
            <button
              onClick={onOpenAIAssistant}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-600/10 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/20 text-xs font-bold hover:bg-purple-600 hover:text-white dark:hover:bg-purple-500 dark:hover:text-white transition-all cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
              <span>Ask Aria</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            title={`Switch Theme (Current: ${theme})`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Let's Connect Link */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-900 dark:text-white hover:text-gray-600 transition-colors border-b border-gray-900 dark:border-white pb-0.5"
          >
            Let's Connect <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-200 bg-transparent hover:bg-gray-100/50 dark:hover:bg-white/10 hover:backdrop-blur-md border border-transparent hover:border-gray-200/50 dark:hover:border-white/10 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] rounded-lg transition-all duration-300"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 dark:bg-[#0b0f17]/98 border-b border-gray-200 dark:border-gray-800 px-4 py-5 shadow-lg space-y-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="block text-base font-medium text-gray-800 dark:text-gray-200 hover:text-blue-600 py-1.5"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
