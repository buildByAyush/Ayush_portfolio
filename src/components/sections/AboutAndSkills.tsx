import React from 'react';
import { User, ArrowUpRight, Code2, GraduationCap, MapPin, Sparkles, Terminal, Cpu, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES } from '@/constants/portfolio';

interface AboutAndSkillsProps {
  onOpenAboutModal: () => void;
  onOpenSkillsModal: () => void;
}

export const AboutAndSkills: React.FC<AboutAndSkillsProps> = ({
  onOpenAboutModal,
  onOpenSkillsModal,
}) => {
  return (
    <>
      {/* About Me Section - Modern Editorial Bento Grid */}
      <section id="about" className="py-20 border-t border-slate-200/60 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  Engineering Profile
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-950 dark:text-white tracking-tight">
                  About Me
                </h2>
              </div>
            </div>

            <button
              onClick={onOpenAboutModal}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white text-xs font-bold transition-all duration-300 shadow-md active:scale-95 cursor-pointer"
            >
              <span>Full Profile & Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bento Grid Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Main Narrative Bento Card (7 Columns) */}
            <div className="lg:col-span-7 relative overflow-hidden p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between space-y-8">
              
              {/* Background ambient accent */}
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-blue-500/5 dark:bg-blue-400/10 blur-3xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-blue-500" />
                  <span>Computer Science & Artificial Intelligence</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug tracking-tight">
                  Building scalable digital infrastructure, intelligent ML models, and user-centric web applications.
                </h3>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  I'm <strong className="text-slate-900 dark:text-white font-semibold">Ayush</strong>, a CS undergraduate specializing in AI. My engineering methodology balances solid backend architecture (Spring Boot, Python, PostgreSQL) with sleek frontend design and explainable ML pipelines (XGBoost, SHAP).
                </p>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  I view software engineering as the art of turning real-world friction into seamless, high-availability software solutions—from recency-boosted search algorithms to campus escalation engines.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 relative z-10">
                <button
                  onClick={onOpenAboutModal}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer group"
                >
                  <span>Explore Background, Education & Experience</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                  Greater Noida, India
                </span>
              </div>
            </div>

            {/* Persona Bento Column (5 Columns) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: Education */}
              <div className="p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-sm flex flex-col justify-between space-y-4 hover:border-blue-500/30 transition-colors">
                <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-fit border border-emerald-500/20">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Degree</span>
                  <h4 className="text-base font-bold text-slate-950 dark:text-white leading-snug">B.Tech Artificial Intelligence</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">NIET Greater Noida (CGPA: 8.24)</p>
                </div>
              </div>

              {/* Card 2: Core Engineering Stack */}
              <div className="p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-sm flex flex-col justify-between space-y-4 hover:border-blue-500/30 transition-colors">
                <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 w-fit border border-indigo-500/20">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Specialization</span>
                  <h4 className="text-base font-bold text-slate-950 dark:text-white leading-snug">Full Stack + Gen AI</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Spring Boot, React & Python ML</p>
                </div>
              </div>

              {/* Card 3: Location & Origin */}
              <div className="p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-sm flex flex-col justify-between space-y-4 hover:border-blue-500/30 transition-colors">
                <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 w-fit border border-amber-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Location</span>
                  <h4 className="text-base font-bold text-slate-950 dark:text-white leading-snug">Greater Noida, UP</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">India (UTC +5:30)</p>
                </div>
              </div>

              {/* Card 4: Availability */}
              <div className="p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-sm flex flex-col justify-between space-y-4 hover:border-blue-500/30 transition-colors">
                <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-fit border border-emerald-500/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Status</span>
                  <h4 className="text-base font-bold text-slate-950 dark:text-white leading-snug flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Open to Roles</span>
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Freelance, Internships & Jobs</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Skills & Technologies Section */}
      <section id="skills" className="py-20 border-t border-slate-200/60 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  Technical Matrix
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-950 dark:text-white tracking-tight">
                  Skills & Technologies
                </h2>
              </div>
            </div>
            <button
              onClick={onOpenSkillsModal}
              className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View Skill Matrix Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Tree-like Skills UI */}
          <div className="relative pl-6 sm:pl-10 py-4">
            {/* Trunk Line */}
            <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            
            <div className="flex flex-col space-y-8">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.name} className="group relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  {/* Node Dot */}
                  <div className="absolute left-[-1.3rem] sm:left-[-2.05rem] top-3 sm:top-1/2 sm:-translate-y-1/2 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-600 group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:scale-125 transition-all duration-300 z-10"></div>
                  
                  {/* Branch Connector Line */}
                  <div className="absolute left-[-0.75rem] sm:left-[-1.35rem] top-4 sm:top-1/2 w-3 sm:w-5 h-0.5 bg-slate-200 dark:bg-slate-800 group-hover:bg-blue-500 transition-colors"></div>
                  
                  {/* Category Title */}
                  <div className="sm:w-40 shrink-0 flex items-center gap-3 ml-2 sm:ml-0">
                    <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {cat.name}
                    </h3>
                  </div>

                  {/* Horizontal Line Connecting Title to Pills */}
                  <div className="hidden sm:block w-6 h-0.5 bg-slate-200 dark:bg-slate-800 shrink-0 -ml-2 group-hover:bg-blue-500 transition-colors"></div>
                  
                  {/* Skill Pills Container */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {cat.items.map((skill) => (
                      <div
                        key={skill.name}
                        onClick={onOpenSkillsModal}
                        className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-blue-500/60 hover:bg-blue-50/60 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 cursor-pointer flex items-center gap-2"
                        title={skill.description}
                      >
                        <span className="text-xs sm:text-sm font-semibold">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
