import React, { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Code2, Link } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants/portfolio';

export const BlogAndContact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 border-t border-gray-100 dark:border-gray-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-semibold">
            <Link className="w-3.5 h-3.5" />
            <span>Connect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-gray-950 dark:text-white">
            Let's Connect
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Feel free to reach out via email or connect with me on social platforms!
          </p>
        </div>

        <div className="w-full max-w-2xl bg-white dark:bg-gray-900/60 p-6 sm:p-8 rounded-2xl border border-gray-200/80 dark:border-gray-800 shadow-2xs space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div
              onClick={handleCopyEmail}
              className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer group flex items-start gap-3.5"
              title="Click to copy email"
            >
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-gray-900 dark:text-gray-100 text-sm">Email</p>
                <p className="text-gray-600 dark:text-gray-300 truncate font-mono text-xs">{PERSONAL_INFO.email}</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{copiedEmail ? 'Copied to clipboard!' : 'Click to copy'}</p>
              </div>
            </div>

            {/* Location */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl flex items-start gap-3.5">
              <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-gray-100 text-sm">Location</p>
                <p className="text-gray-600 dark:text-gray-300 text-xs">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>

          {/* Active Profiles Section */}
          <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 mt-4">Active Profiles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl transition-all border border-transparent flex items-center justify-between group hover:bg-gray-900 dark:hover:bg-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                    <Github className="w-4 h-4 text-gray-900 dark:text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white group-hover:text-white dark:group-hover:text-gray-900 text-sm transition-colors">GitHub</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 group-hover:text-gray-300 dark:group-hover:text-gray-600 mt-0.5 transition-colors">Source code</p>
                  </div>
                </div>
              </a>

              {PERSONAL_INFO.leetcode && (
                <a
                  href={PERSONAL_INFO.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl transition-all border border-transparent flex items-center justify-between group hover:bg-orange-500 dark:hover:bg-orange-500"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                      <Code2 className="w-4 h-4 text-orange-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white group-hover:text-white text-sm transition-colors">LeetCode</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 group-hover:text-orange-100 mt-0.5 transition-colors">Problem solving</p>
                    </div>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Social Links Row */}
          <div className="pt-2">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl transition-all flex items-center justify-center gap-2.5 font-semibold text-xs group w-full border border-gray-200/50 dark:border-gray-700/50 hover:bg-blue-600 dark:hover:bg-blue-600 hover:border-blue-600 dark:hover:border-blue-600 text-gray-900 dark:text-white hover:text-white dark:hover:text-white"
            >
              <Linkedin className="w-4 h-4 text-blue-600 group-hover:text-white group-hover:scale-110 transition-all" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
