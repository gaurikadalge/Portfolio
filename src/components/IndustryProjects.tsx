import React from 'react';
import {
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Factory,
  FileSearch,
  ScanFace,
  ShieldCheck,
} from 'lucide-react';
import { INDUSTRY_PROJECTS, IndustryProject } from '../data/portfolioData';

export const IndustryProjects: React.FC = () => {
  const getIcon = (iconName: IndustryProject['iconName']) => {
    switch (iconName) {
      case 'Factory':
        return <Factory size={22} />;
      case 'FileSearch':
        return <FileSearch size={22} />;
      case 'ScanFace':
        return <ScanFace size={22} />;
      case 'Building2':
        return <Building2 size={22} />;
      case 'ShieldCheck':
        return <ShieldCheck size={22} />;
      case 'Bot':
        return <Bot size={22} />;
    }
  };

  return (
    <section
      id="industry-projects"
      className="py-16 sm:py-20 bg-[#FBFBFA] border-t border-stone-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
              <Briefcase size={13} />
              <span>Real-World Collaborations</span>
            </div>
            <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
              INDUSTRY PROJECTS
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 max-w-md leading-relaxed">
            Applied projects delivered in collaboration with industry partners and national research organizations.
          </p>
        </div>

        {/* 3x2 Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRY_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div>
                {/* Top Row: Icon + Status Badge */}
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700 flex items-center justify-center group-hover:bg-amber-100 transition-colors shrink-0">
                    {getIcon(project.iconName)}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200/80">
                      <CheckCircle2 size={11} className="text-emerald-600" />
                      <span>{project.status}</span>
                    </span>
                    {project.patentNote && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300/80">
                        {project.patentNote}
                      </span>
                    )}
                  </div>
                </div>

                {/* Index & Domain */}
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-stone-400 mb-1.5">
                  <span>0{idx + 1}</span>
                  <span>•</span>
                  <span className="text-amber-700">{project.domain}</span>
                </div>

                {/* Title & Organization */}
                <h3 className="font-display-hero text-lg sm:text-[1.15rem] text-[#0F0E0D] group-hover:text-amber-800 transition-colors leading-snug">
                  {project.title}
                </h3>
                <div className="text-[11px] font-semibold text-stone-500 mt-0.5">
                  {project.organization}
                </div>

                <p className="mt-3 text-xs text-stone-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                <span>Industry Track</span>
                <span className="text-stone-700">Verified Deliverable</span>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Editorial Summary Bar */}
        <div className="mt-6 bg-[#0F0E0D] text-white rounded-2xl p-5 sm:p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
          <div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-500/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <div className="font-display-hero text-3xl sm:text-4xl text-amber-400 shrink-0">
              0{INDUSTRY_PROJECTS.length}
            </div>
            <div>
              <h3 className="font-display-hero text-base sm:text-lg text-white">
                Industry Engagements
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed max-w-xl mt-0.5">
                Spanning industrial systems, audit digital twins, deepfake detection, cybersecurity, Edge AI hardware, and partner-led engineering solutions.
              </p>
            </div>
          </div>

          <div className="relative z-10 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#0F0E0D] bg-amber-400 hover:bg-amber-300 transition-colors"
            >
              <span>Open to collaborations →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
