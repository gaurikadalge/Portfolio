import React, { useState } from 'react';
import {
  GitPullRequest,
  GitMerge,
  ExternalLink,
  Github,
  Star,
  BookOpen,
} from 'lucide-react';
import { OPEN_SOURCE_REPOS, OPEN_SOURCE_PRS } from '../data/portfolioData';

export const OpenSource: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'merged' | 'open'>('all');

  const mergedCount = OPEN_SOURCE_PRS.filter((pr) => pr.state === 'merged').length;
  const openCount = OPEN_SOURCE_PRS.filter((pr) => pr.state === 'open').length;

  const filteredPRs =
    filter === 'all'
      ? OPEN_SOURCE_PRS
      : OPEN_SOURCE_PRS.filter((pr) => pr.state === filter);

  return (
    <section
      id="open-source"
      className="py-16 sm:py-20 bg-stone-50/60 border-t border-stone-200/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
              <GitPullRequest size={13} />
              <span>GitHub Contributions</span>
            </div>
            <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
              OPEN SOURCE
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-xs sm:text-sm text-stone-600 max-w-md md:text-right leading-relaxed">
              Verified pull requests across external open-source repositories including SymPy, Glowfin, lrvx, and multi-agent AI tools.
            </p>
            <a
              href="https://github.com/gaurikadalge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-800 hover:text-amber-700 transition-colors"
            >
              <Github size={13} />
              <span>github.com/gaurikadalge</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        {/* Compact Summary Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-stone-200/90 px-4 py-3.5 shadow-2xs">
            <div className="font-display-hero text-2xl sm:text-[1.7rem] text-[#0F0E0D]">
              {OPEN_SOURCE_REPOS.length}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 mt-0.5">
              External Repos
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200/90 px-4 py-3.5 shadow-2xs">
            <div className="font-display-hero text-2xl sm:text-[1.7rem] text-emerald-700">
              {mergedCount}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 mt-0.5">
              Merged PRs
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200/90 px-4 py-3.5 shadow-2xs">
            <div className="font-display-hero text-2xl sm:text-[1.7rem] text-amber-700">
              {openCount}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 mt-0.5">
              Open PRs
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-stone-200/90 px-4 py-3.5 shadow-2xs">
            <div className="font-display-hero text-2xl sm:text-[1.7rem] text-[#0F0E0D]">
              26
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 mt-0.5">
              Public Repos
            </div>
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-stone-500 mb-3">
            <BookOpen size={12} className="text-amber-600" />
            <span>Contributed Repositories ({OPEN_SOURCE_REPOS.length})</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {OPEN_SOURCE_REPOS.map((repo) => (
              <a
                key={repo.fullName}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-stone-200/90 p-4 shadow-2xs hover:shadow-md hover:border-amber-200 transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-semibold text-amber-800 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-md">
                      {repo.language}
                    </span>
                    {repo.stars > 0 && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-stone-500">
                        <Star size={10} className="text-amber-500 fill-amber-400" />
                        {repo.stars >= 1000
                          ? `${(repo.stars / 1000).toFixed(1)}k`
                          : repo.stars}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xs sm:text-[13px] font-bold text-[#0F0E0D] group-hover:text-amber-800 transition-colors break-all leading-snug">
                    {repo.fullName}
                  </h3>

                  <p className="mt-1.5 text-[11px] text-stone-500 leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[10px] font-semibold text-stone-500">
                  <span>
                    {repo.mergedCount > 0 ? `${repo.mergedCount} merged` : ''}
                    {repo.mergedCount > 0 && repo.openCount > 0 ? ' • ' : ''}
                    {repo.openCount > 0 ? `${repo.openCount} open` : ''}
                  </span>
                  <ExternalLink
                    size={11}
                    className="text-stone-400 group-hover:text-amber-700 transition-colors"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Pull Requests Ledger with Tabs */}
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-50/60">
            <span className="text-[11px] font-bold uppercase tracking-widest text-stone-600">
              Pull Request Log
            </span>

            <div className="flex items-center gap-1.5">
              {[
                { key: 'all' as const, label: `All (${OPEN_SOURCE_PRS.length})` },
                { key: 'merged' as const, label: `Merged (${mergedCount})` },
                { key: 'open' as const, label: `Open (${openCount})` },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      active
                        ? 'bg-[#0F0E0D] text-white shadow-2xs'
                        : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-stone-100 max-h-[420px] overflow-y-auto">
            {filteredPRs.map((pr) => (
              <a
                key={`${pr.repo}-${pr.number}`}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 hover:bg-stone-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 mt-0.5 sm:mt-0 ${
                      pr.state === 'merged'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80'
                        : 'bg-amber-50 text-amber-800 border border-amber-200/80'
                    }`}
                  >
                    {pr.state === 'merged' ? (
                      <GitMerge size={10} />
                    ) : (
                      <GitPullRequest size={10} />
                    )}
                    <span>{pr.state}</span>
                  </span>

                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-medium text-stone-900 group-hover:text-amber-800 transition-colors truncate">
                      {pr.title}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-stone-400 mt-0.5">
                      <span className="text-stone-600 font-semibold">
                        {pr.repo}#{pr.number}
                      </span>
                      <span>•</span>
                      <span>{pr.date}</span>
                    </div>
                  </div>
                </div>

                <ExternalLink
                  size={13}
                  className="text-stone-300 group-hover:text-amber-700 shrink-0 hidden sm:block transition-colors"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
