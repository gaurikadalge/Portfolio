import React from 'react';
import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const internships = EXPERIENCES.filter((e) => e.type === 'Internship');
  const otherExperiences = EXPERIENCES.filter((e) => e.type !== 'Internship');

  const renderExperienceRow = (exp: (typeof EXPERIENCES)[number], idx: number) => (
    <div
      key={`${exp.organization}-${idx}`}
      className="p-5 sm:p-6 hover:bg-stone-50/70 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
    >
      {/* Column 1: Timeline & Type */}
      <div className="lg:col-span-3 space-y-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold font-mono text-stone-500 uppercase tracking-wider">
          <Calendar size={12} className="text-amber-600" />
          <span>{exp.period}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
              exp.type === 'Internship'
                ? 'bg-amber-100 text-amber-900 border border-amber-200'
                : 'bg-stone-100 text-stone-700'
            }`}
          >
            {exp.type}
          </span>
          <span className="text-[11px] text-stone-400 flex items-center gap-1">
            <MapPin size={10} /> {exp.location}
          </span>
        </div>
      </div>

      {/* Column 2: Role & Organization */}
      <div className="lg:col-span-4 space-y-0.5">
        <h3 className="font-display-hero text-base sm:text-lg text-[#0F0E0D]">
          {exp.role}
        </h3>
        <div className="text-xs sm:text-[13px] font-semibold text-amber-800">
          {exp.organization}
        </div>
      </div>

      {/* Column 3: Responsibilities & Tech Stack */}
      <div className="lg:col-span-5 space-y-2.5">
        <ul className="space-y-1">
          {exp.highlights.map((h, i) => (
            <li key={i} className="text-xs text-stone-600 leading-relaxed flex items-start gap-2">
              <span className="text-amber-600 font-bold shrink-0 mt-0.5">•</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1 pt-0.5">
          {exp.technologies.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-stone-100 text-stone-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="experience" className="py-16 sm:py-20 bg-stone-50/50 border-t border-stone-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
              <Sparkles size={13} />
              <span>Career Trajectory</span>
            </div>
            <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
              EXPERIENCE
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 max-w-md leading-relaxed">
            AI &amp; cybersecurity fellowship at DeepCytes UK, space research internship at BSERC, active open-source contributions, and industry data simulations.
          </p>
        </div>

        {/* Internships Highlight Group */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-stone-500 mb-2.5">
            <Briefcase size={12} className="text-amber-600" />
            <span>Internships ({internships.length})</span>
          </div>
          <div className="bg-white rounded-2xl border border-amber-200/90 shadow-xs overflow-hidden">
            <div className="divide-y divide-stone-200/80">
              {internships.map((exp, idx) => renderExperienceRow(exp, idx))}
            </div>
          </div>
        </div>

        {/* Open Source & Job Simulations */}
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-stone-500 mb-2.5">
            <Sparkles size={12} className="text-amber-600" />
            <span>Open Source &amp; Simulations</span>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden">
            <div className="divide-y divide-stone-200/80">
              {otherExperiences.map((exp, idx) => renderExperienceRow(exp, idx))}
            </div>
          </div>
        </div>

        {/* Engineering Standards Preview */}
        <div className="mt-10 bg-stone-900 text-white rounded-2xl p-6 sm:p-7 shadow-md overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-400">
                <Briefcase size={12} />
                <span>Engineering Standards</span>
              </div>
              <h3 className="font-display-hero text-xl sm:text-2xl text-white">
                TURNING SYSTEMS VISION INTO PRODUCTION
              </h3>
              <p className="text-xs sm:text-[13px] text-stone-300 leading-relaxed max-w-xl">
                Every system prioritizes verifiable benchmarks, automated testing, reproducible builds, and resilient fallbacks — from 123 regression tests in OFFAIR to hybrid RAG evaluation and multi-provider LLM chains.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="bg-stone-800/80 rounded-xl p-3.5 border border-stone-700">
                <div className="font-display-hero text-xl text-amber-400">123</div>
                <div className="text-[10px] text-stone-400 mt-0.5 uppercase">Test Functions in OFFAIR</div>
              </div>
              <div className="bg-stone-800/80 rounded-xl p-3.5 border border-stone-700">
                <div className="font-display-hero text-xl text-amber-400">0.94</div>
                <div className="text-[10px] text-stone-400 mt-0.5 uppercase">Recall@5 in RAG Assistant</div>
              </div>
              <div className="bg-stone-800/80 rounded-xl p-3.5 border border-stone-700">
                <div className="font-display-hero text-xl text-amber-400">16 / 21</div>
                <div className="text-[10px] text-stone-400 mt-0.5 uppercase">Merged / Total OSS PRs</div>
              </div>
              <div className="bg-stone-800/80 rounded-xl p-3.5 border border-stone-700">
                <div className="font-display-hero text-xl text-amber-400">96.0%</div>
                <div className="text-[10px] text-stone-400 mt-0.5 uppercase">Ensemble MRI Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
