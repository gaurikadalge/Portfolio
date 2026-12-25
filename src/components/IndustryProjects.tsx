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
      className="py-24 sm:py-32 bg-[#FBFBFA] border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              <Briefcase size={14} />
              <span>Real-World Collaborations</span>
            </div>
            <h2 className="font-display-hero text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#0F0E0D]">
              INDUSTRY PROJECTS
            </h2>
          </div>

          <p className="text-sm sm:text-base text-stone-600 max-w-md">
            Applied projects delivered in collaboration with industry partners and national research organizations.
          </p>
        </div>

        {/* 3x2 Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {INDUSTRY_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="group bg-white rounded-3xl border border-stone-200/90 p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Top Row: Icon + Status Badge */}
                <div className="flex items-start justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-700 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                    {getIcon(project.iconName)}
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200/80">
                    <CheckCircle2 size={12} className="text-emerald-600" />
                    <span>{project.status}</span>
                  </span>
                </div>

                {/* Index & Domain */}
                <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 mb-2">
                  <span>0{idx + 1}</span>
                  <span>•</span>
                  <span className="text-amber-700">{project.domain}</span>
                </div>

                {/* Title & Organization */}
                <h3 className="font-display-hero text-2xl text-[#0F0E0D] group-hover:text-amber-800 transition-colors leading-snug">
                  {project.title}
                </h3>
                <div className="text-xs font-semibold text-stone-500 mt-1">
                  {project.organization}
                </div>

                <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                <span>Industry Track</span>
                <span className="text-stone-700">Verified Deliverable</span>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Editorial Summary Bar */}
        <div className="mt-8 bg-[#0F0E0D] text-white rounded-3xl p-7 sm:p-9 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-amber-500/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="font-display-hero text-4xl sm:text-5xl text-amber-400 shrink-0">
              0{INDUSTRY_PROJECTS.length}
            </div>
            <div>
              <h3 className="font-display-hero text-lg sm:text-xl text-white">
                Industry Engagements
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed max-w-2xl mt-1">
                Spanning industrial systems, audit digital twins, deepfake detection, cybersecurity, Edge AI robotics, and partner-led engineering solutions.
              </p>
            </div>
          </div>

          <div className="relative z-10 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#0F0E0D] bg-amber-400 hover:bg-amber-300 transition-colors"
            >
              <span>Open to industry collaborations →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
