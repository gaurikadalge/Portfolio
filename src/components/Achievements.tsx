import React from 'react';
import { Trophy, Award, BookCheck, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Patent':
        return <ShieldAlert className="text-amber-600" size={20} />;
      case 'Competition':
        return <Trophy className="text-amber-600" size={20} />;
      case 'Certification':
        return <BookCheck className="text-amber-600" size={20} />;
      default:
        return <Award className="text-amber-600" size={20} />;
    }
  };

  return (
    <section id="achievements" className="py-16 sm:py-20 bg-[#FBFBFA] border-t border-stone-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
              <Sparkles size={13} />
              <span>Honors &amp; Intellectual Property</span>
            </div>
            <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
              ACHIEVEMENTS &amp; RESEARCH
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 max-w-md leading-relaxed">
            National hackathon podium finishes, patent-pending IoT &amp; Edge AI research, and professional cloud &amp; FinTech specializations.
          </p>
        </div>

        {/* Timeline / Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/90 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div>
                {/* Top Badge & Date Row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-amber-50 border border-amber-200/60">
                      {getCategoryIcon(item.category)}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                      {item.category}
                    </span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-amber-100 text-amber-900 border border-amber-200">
                    {item.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-display-hero text-base sm:text-[17px] text-[#0F0E0D] leading-snug">
                  {item.title}
                </h3>
                <div className="text-[11px] font-semibold text-amber-800 mt-1">
                  {item.organization} • {item.date}
                </div>

                <p className="mt-2.5 text-xs text-stone-600 leading-relaxed">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="mt-3 pt-3 border-t border-stone-100 space-y-1.5">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-stone-600">
                      <CheckCircle2 size={12} className="text-amber-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
