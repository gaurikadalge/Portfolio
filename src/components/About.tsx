import React from 'react';
import { GraduationCap, Award, Compass, Sparkles, BookOpen, Users } from 'lucide-react';
import { PERSONAL_INFO, LEADERSHIP_ROLES } from '../data/portfolioData';

export const About: React.FC = () => {
  const interests = [
    { title: "Agentic AI & LLMs", desc: "Multi-agent systems, tool calling, structured outputs, and fallback orchestration." },
    { title: "Hybrid RAG & Retrieval", desc: "Dense/sparse fusion, Reciprocal Rank Fusion, cross-encoders, and citation validation." },
    { title: "AI & Cybersecurity", desc: "Applied research at the intersection of AI/ML, redaction, zero trust, and deepfake detection." },
    { title: "FinTech & Data Engineering", desc: "Idempotent ELT reconciliation, general ledger audit trails, and financial compliance." },
    { title: "Edge AI & IoT Systems", desc: "LoRa mesh resilience, ESP32 microcontrollers, sensor fusion, and offline edge prediction." },
    { title: "Full-Stack Software", desc: "FastAPI microservices, polyglot databases (Postgres, Mongo, pgvector), and Docker sandboxes." },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-[#FBFBFA] border-t border-stone-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
            <Compass size={13} />
            <span>Profile & Engineering Ethos</span>
          </div>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
            ABOUT ME
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
            Computer Science (AI) undergraduate at Vishwakarma Institute of Technology, Pune, developing end-to-end AI/ML solutions, Multimodal RAG pipelines, scalable backend services, and reliable full-stack applications.
          </p>
        </div>

        {/* 2-Column Grid: Academic Journey & Technical Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Education & Academic Credentials */}
          <div className="lg:col-span-5 space-y-5">
            {/* Primary University Card */}
            <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-amber-100/70 text-amber-800">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Primary Degree
                  </span>
                  <h3 className="font-display-hero text-base sm:text-lg text-[#0F0E0D] leading-snug">
                    {PERSONAL_INFO.education.institution}
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-stone-200/80 pt-3.5">
                <div>
                  <div className="text-xs sm:text-[13px] font-semibold text-stone-800">
                    {PERSONAL_INFO.education.degree}
                  </div>
                  <div className="text-[11px] text-stone-500">
                    {PERSONAL_INFO.education.timeline}
                  </div>
                </div>

                {/* CGPA Callout */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200">
                  <Sparkles size={12} className="text-amber-600" />
                  <span className="text-[11px] font-bold text-amber-950">
                    Cumulative GPA: {PERSONAL_INFO.education.cgpa}
                  </span>
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed pt-1">
                  Relevant coursework: Data Structures &amp; Algorithms, DBMS, Object-Oriented Programming, Operating Systems, and Computer Networks.
                </p>
              </div>

              {/* Schooling Highlights */}
              <div className="mt-5 pt-4 border-t border-stone-200/80 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Academic Foundation
                </div>
                {PERSONAL_INFO.education.secondaryEducation.map((sec, idx) => (
                  <div key={idx} className="flex items-center justify-between text-[11px] py-0.5">
                    <span className="text-stone-700 font-medium">{sec.school}</span>
                    <span className="font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded">
                      {sec.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Patent & Intellectual Property Highlight */}
            <div className="bg-stone-900 text-white rounded-2xl p-5 sm:p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 translate-x-4 -translate-y-4 w-28 h-28 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2 text-amber-400 mb-2.5">
                <Award size={15} />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Intellectual Property • 2 Patents Pending
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-display-hero text-sm sm:text-[15px] text-white mb-1">
                    IoT Based Disaster Management System
                  </h4>
                  <p className="text-[11px] text-stone-300 leading-relaxed mb-1.5">
                    Decentralized LoRa Mesh and Edge AI system for risk prediction during infrastructure collapse.
                  </p>
                  <div className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-stone-800 text-amber-300 border border-stone-700">
                    South African Patent App No. 2026/05095 (CIPC)
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-800">
                  <h4 className="font-display-hero text-sm sm:text-[15px] text-white mb-1">
                    AI-Powered Gesture Controlled 4WD Rover
                  </h4>
                  <p className="text-[11px] text-stone-300 leading-relaxed mb-1.5">
                    Edge-AI rover with real-time hand gesture control (MediaPipe, OpenCV, ESP32) — Gearup Technologies.
                  </p>
                  <div className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-stone-800 text-amber-300 border border-stone-700">
                    South African Patent Pending (CIPC)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Domains & Leadership */}
          <div className="lg:col-span-7 space-y-5">
            {/* Core Interest Pillars */}
            <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-4">
                <BookOpen size={14} className="text-amber-600" />
                <span>Core Engineering Domains</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {interests.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-stone-50 hover:bg-white border border-stone-200/80 hover:border-amber-200 transition-all shadow-2xs hover:shadow-xs"
                  >
                    <h4 className="text-xs sm:text-[13px] font-bold text-stone-900 mb-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership & Campus Roles */}
            <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-4">
                <Users size={14} className="text-amber-600" />
                <span>Leadership & Student Councils</span>
              </div>

              <div className="space-y-3">
                {LEADERSHIP_ROLES.map((role, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2.5 border-b border-stone-100 last:border-0 last:pb-0">
                    <div>
                      <span className="text-xs sm:text-[13px] font-bold text-stone-900">
                        {role.role}
                      </span>
                      <span className="text-[11px] font-medium text-amber-700 ml-2">
                        • {role.organization}
                      </span>
                      <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                        {role.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
