import React, { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-stone-50/50 border-t border-stone-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
            <Sparkles size={13} />
            <span>Let's Build Together</span>
          </div>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
            GET IN TOUCH
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xl mx-auto">
            Whether you are exploring opportunities in AI / ML Engineering, Software Development, FinTech, or applied AI &amp; cybersecurity research — I'd love to connect.
          </p>
        </div>

        {/* Contact Container */}
        <div className="max-w-2xl mx-auto glass-panel rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-200 text-center">
          {/* Email Box */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-50 border border-stone-200/90 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-amber-100 text-amber-900">
                <Mail size={18} />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Direct Email
                </div>
                <div className="text-sm sm:text-base font-mono font-bold text-stone-900">
                  {PERSONAL_INFO.contact.email}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyEmail}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition-colors shadow-2xs"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PERSONAL_INFO.contact.email}?subject=Collaboration%20Inquiry%20via%20Portfolio`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider text-white bg-[#0F0E0D] hover:bg-stone-800 transition-colors shadow-sm"
              >
                <span>Compose</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 transition-all shadow-2xs hover:shadow-xs flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-stone-100 text-stone-900 group-hover:bg-amber-100 group-hover:text-amber-900 transition-colors">
                  <Github size={18} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    GitHub
                  </div>
                  <div className="text-xs sm:text-[13px] font-bold text-stone-900">
                    @gaurikadalge
                  </div>
                </div>
              </div>
              <ArrowUpRight size={14} className="text-stone-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 transition-all shadow-2xs hover:shadow-xs flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-stone-100 text-stone-900 group-hover:bg-amber-100 group-hover:text-amber-900 transition-colors">
                  <Linkedin size={18} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    LinkedIn
                  </div>
                  <div className="text-xs sm:text-[13px] font-bold text-stone-900">
                    in/gauri-kadalge-2847b3336
                  </div>
                </div>
              </div>
              <ArrowUpRight size={14} className="text-stone-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-200/80 text-[11px] text-stone-500">
            Based in Pune, India • Open to AI / ML Engineer &amp; Software Development Engineer roles.
          </div>
        </div>
      </div>
    </section>
  );
};
