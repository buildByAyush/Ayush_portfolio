import React, { useState } from 'react';
import { X, Search, Code2, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/constants/portfolio';

interface SkillModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SkillModal: React.FC<SkillModalProps> = ({ isOpen, onClose }) => {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  if (!isOpen) return null;

  const categories = ['All', 'Languages', 'Frontend', 'Backend', 'AI / ML', 'Databases', 'Tools'];

  const allSkills = SKILL_CATEGORIES.flatMap((c) => c.items);
  const filteredSkills = allSkills.filter((s) => {
    const matchesCat = selectedCat === 'All' || s.category === selectedCat;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || (s.description && s.description.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50 dark:bg-gray-950">
          <div className="flex items-center gap-2.5">
            <Code2 className="w-5 h-5 text-gray-950 dark:text-white" />
            <h2 className="text-xl font-bold font-heading text-gray-950 dark:text-white">
              All Technical Skills
            </h2>
          </div>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search skills or technologies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedCat === c
                    ? 'bg-gray-950 dark:bg-white text-white dark:text-gray-950'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh]">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-3.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-2xl space-y-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-500/50 hover:text-blue-600 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {skill.name}
                </span>
                <span className="text-[10px] font-semibold text-gray-400 bg-gray-200 dark:bg-gray-700 group-hover:bg-blue-100 dark:group-hover:bg-blue-800/30 group-hover:text-blue-600 dark:group-hover:text-blue-300 px-2 py-0.5 rounded-md transition-colors">
                  {skill.category}
                </span>
              </div>
              {skill.description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed group-hover:text-blue-700/70 dark:group-hover:text-blue-300/70 transition-colors">
                  {skill.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex justify-end bg-gray-50 dark:bg-gray-950">
          <button
            onClick={onClose}
            className="text-xs font-semibold bg-gray-950 dark:bg-white text-white dark:text-gray-950 px-4 py-2 rounded-xl"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
