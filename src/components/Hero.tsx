import React from 'react';
import { ArrowDown, Download, ExternalLink, Sparkles, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-24 pb-10 flex flex-col justify-between overflow-hidden bg-[#FBFBFA]"
    >
      {/* Radiant Sunburst / Warm Golden Glow Layer behind the portrait */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[540px] h-[540px] sm:w-[680px] sm:h-[680px] lg:w-[820px] lg:h-[820px] rounded-full pointer-events-none hero-glow-layer z-0"
        aria-hidden="true"
      />

      {/* Subtle background engineering grid pattern */}
      <div 
        className="absolute inset-0 bg-subtle-grid-pattern opacity-40 pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col justify-between">
        {/* Top Script Accent + Availability Pill */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 sm:pt-4 mb-3">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-stone-200/90 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-stone-800">
              {PERSONAL_INFO.statusText}
            </span>
          </div>

          {/* Editorial Script Accent: "Hey, there" */}
          <div className="text-center sm:text-right">
            <span className="font-editorial-script text-4xl sm:text-5xl lg:text-[3.5rem] text-[#1C1A18] tracking-normal">
              Hey, there
            </span>
          </div>
        </div>

        {/* Central Composition: Left Title - Center Portrait - Right Subtitle */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-5 my-auto pt-1 pb-6">
          {/* Left Column: Bold Condensed Editorial Headline in Libre Baskerville */}
          <div className="lg:col-span-4 z-20 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-0.5">
              <h2 className="font-baskerville text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl uppercase leading-[1.02] text-[#0F0E0D] font-bold tracking-tight">
                I AM
              </h2>
              <h1 className="font-baskerville text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem] uppercase leading-[1.0] text-[#0F0E0D] font-bold tracking-tight">
                GAURI
              </h1>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-stone-600 font-normal leading-relaxed max-w-xs mx-auto lg:mx-0">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Quick Badges */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-stone-100 text-stone-800 border border-stone-200">
                <Sparkles size={11} className="text-amber-600" />
                9.3 CGPA • VIT Pune
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                <Award size={11} className="text-amber-600" />
                Patent Pending
              </span>
            </div>
          </div>

          {/* Center Column: Refined portrait preserving full blazer */}
          <div className="lg:col-span-4 z-10 flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[270px] sm:max-w-[320px] md:max-w-[350px] lg:max-w-[390px] xl:max-w-[420px]">
              {/* Subtle warm halo ring */}
              <div 
                className="absolute inset-0 rounded-full bg-amber-400/25 blur-3xl scale-105 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative overflow-visible flex justify-center">
                <img
                  src="./gauri-hero.png"
                  alt="Gauri Vijay Kadalge — Portrait"
                  className="w-full h-auto max-h-[380px] sm:max-h-[430px] lg:max-h-[470px] object-contain filter drop-shadow-md select-none transition-transform duration-700 hover:scale-[1.02]"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Roles matching CVs — AI / ML Engineer & SDE */}
          <div className="lg:col-span-4 z-20 text-center lg:text-left order-3">
            <div className="space-y-0.5">
              <h3 className="font-baskerville text-2xl sm:text-3xl xl:text-[2.45rem] uppercase leading-[1.08] text-[#0F0E0D] font-bold tracking-tight">
                AI / ML
              </h3>
              <h3 className="font-baskerville text-2xl sm:text-3xl xl:text-[2.45rem] uppercase leading-[1.08] text-amber-700 font-bold tracking-tight">
                ENGINEER
              </h3>
            </div>

            <p className="mt-3.5 text-xs sm:text-[13px] text-stone-600 font-normal leading-relaxed max-w-xs mx-auto lg:mx-0">
              AI / ML &amp; Software Development Engineer building Multimodal RAG, Multi-Agent LLMs, FastAPI backends, and scalable data-intensive systems. B.Tech CS (AI) at VIT Pune.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white bg-[#0F0E0D] hover:bg-stone-800 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowDown size={13} />
              </a>

              <button
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 transition-all shadow-xs hover:shadow-sm hover:-translate-y-0.5"
              >
                <Download size={13} className="text-amber-600" />
                <span>Download CV</span>
              </button>
            </div>

            {/* Academic Snapshot Pill */}
            <div className="mt-5 pt-4 border-t border-stone-200/80 flex items-center justify-center lg:justify-start gap-3 text-[11px] text-stone-500">
              <span className="font-semibold text-stone-800">B.Tech AI '28</span>
              <span>•</span>
              <a 
                href={PERSONAL_INFO.contact.github}
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-black inline-flex items-center gap-1 font-semibold text-stone-700"
              >
                GitHub <ExternalLink size={11} />
              </a>
              <span>•</span>
              <a 
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-black inline-flex items-center gap-1 font-semibold text-stone-700"
              >
                LinkedIn <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Bar — Compact Editorial Counter Cards */}
        <div className="pt-5 pb-1 border-t border-stone-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div 
                key={idx}
                className="glass-panel-subtle rounded-2xl px-4 py-3 transition-transform hover:-translate-y-0.5 duration-200"
              >
                <div className="font-display-hero text-xl sm:text-2xl lg:text-[1.75rem] text-[#0F0E0D]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[10px] sm:text-[11px] font-medium text-stone-500 tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
