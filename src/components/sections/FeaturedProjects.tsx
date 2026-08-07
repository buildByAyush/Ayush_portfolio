import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/constants/portfolio';
import { Project } from '@/types';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

const getInitials = (title: string) => {
  const caps = title.match(/[A-Z]/g);
  if (caps && caps.length > 1) {
    return caps.join('').substring(0, 3);
  }
  return title.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 3);
};

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'Full Stack', 'AI/ML'];

  const filteredProjects = selectedFilter === 'All'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category.toLowerCase().includes(selectedFilter.toLowerCase()) || p.category === selectedFilter);

  // Handle manual scroll to update active dot
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, offsetWidth } = scrollContainerRef.current;
    
    // Calculate which item is most visible
    // For a card width + gap, we estimate active index by how far we've scrolled
    // A safe way is simply scrollLeft / total scrollable area * (number of items - 1)
    if (filteredProjects.length > 1) {
      const maxScroll = scrollWidth - offsetWidth;
      if (maxScroll <= 0) {
        setActiveIndex(0);
        return;
      }
      const scrollPercentage = Math.max(0, Math.min(1, scrollLeft / maxScroll));
      const index = Math.round(scrollPercentage * (filteredProjects.length - 1));
      setActiveIndex(index);
    }
  };

  // Auto scroll logic
  useEffect(() => {
    if (isInteracting || filteredProjects.length <= 1) return;

    const intervalId = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, offsetWidth } = scrollContainerRef.current;
        const maxScroll = scrollWidth - offsetWidth;
        
        let nextScrollLeft = scrollLeft + offsetWidth * 0.8; // Scroll by roughly one item

        if (scrollLeft >= maxScroll - 10) {
          // If we reached the end, go back to start
          nextScrollLeft = 0;
        }

        scrollContainerRef.current.scrollTo({
          left: nextScrollLeft,
          behavior: 'smooth'
        });
      }
    }, 4000); // 4 seconds delay for auto scroll

    return () => clearInterval(intervalId);
  }, [isInteracting, filteredProjects.length]);

  // Handle dot click
  const scrollToProject = (index: number) => {
    if (!scrollContainerRef.current) return;
    const { scrollWidth, offsetWidth } = scrollContainerRef.current;
    const maxScroll = scrollWidth - offsetWidth;
    
    // Approximate scroll position for the index
    const targetScroll = (index / (filteredProjects.length - 1)) * maxScroll;
    
    scrollContainerRef.current.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
    setActiveIndex(index);
    
    // Pause auto-scroll briefly when manually navigating
    setIsInteracting(true);
    setTimeout(() => setIsInteracting(false), 5000);
  };

  return (
    <section id="projects" className="py-16 sm:py-20 relative overflow-hidden bg-transparent dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Header & Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-gray-950 dark:text-white" />
            <h2 className="text-2xl font-bold font-heading text-gray-950 dark:text-white">
              Featured Projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-gray-100 dark:bg-gray-800/80 p-1 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedFilter === cat
                    ? 'bg-white dark:bg-gray-900 text-gray-950 dark:text-white shadow-2xs'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid (3 cards per row on desktop, matching Screenshot 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={`${project.id}-${idx}`}
              onClick={() => onSelectProject(project)}
              className="group relative bg-white dark:bg-gray-900 rounded-3xl border border-gray-200/70 dark:border-gray-800 shadow-2xs hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
            >
              {/* Top Banner (Light soft blue background matching Screenshot 1) */}
              <div className="relative h-44 bg-[#e0ecfb] dark:bg-blue-950/40 p-4 flex items-center justify-center border-b border-blue-100 dark:border-gray-800 overflow-hidden">
                {/* Category Badge (Top-Left) */}
                <span className="absolute top-3.5 left-3.5 bg-white dark:bg-gray-900 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 shadow-2xs border border-gray-100 dark:border-gray-800 z-10">
                  {project.category}
                </span>

                {/* Status Badge (Top-Right) */}
                {project.status && (
                  <span className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-2xs flex items-center gap-1.5 z-10 ${
                    project.status === 'Completed'
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                      : 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      project.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500 animate-pulse'
                    }`} />
                    {project.status}
                  </span>
                )}

                {/* Center Initials Squircle Box (Matching Screenshot 1) */}
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-900 shadow-md border border-gray-100 dark:border-gray-800 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:border-blue-600 transition-all duration-300 z-10">
                  <span className="text-2xl font-black font-heading text-gray-900 dark:text-white group-hover:text-white tracking-tighter transition-colors">
                    {getInitials(project.title)}
                  </span>
                </div>
              </div>

              {/* Bottom Body Content */}
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <h3
                  className="text-xl font-bold font-heading text-gray-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-semibold px-2.5 py-1 rounded-md group-hover:border-gray-300 dark:group-hover:border-gray-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Links (Separated by border line) */}
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-semibold text-gray-900 dark:text-white">
                  <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white transition-colors"
                    >
                      <span>GitHub</span>
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Indicators (Matching Screenshot 1) */}
        {filteredProjects.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700" />
            <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700" />
            <span className="w-6 h-2 rounded-full bg-blue-600 dark:bg-blue-500" />
          </div>
        )}

      </div>
    </section>
  );
};
