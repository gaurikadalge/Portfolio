import React, { useState } from 'react';
import { Github, ArrowUpRight, Sparkles, Filter, ChevronDown, Pin } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAll, setShowAll] = useState<boolean>(false);

  const categories = [
    'All',
    'AI / ML / LLM',
    'FinTech',
    'Edge AI & Embedded',
    'IoT & Research',
    'Software Engineering',
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  // Show top 3 pinned projects by default, unfold remaining when showAll is true
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setShowAll(false);
  };

  return (
    <section id="projects" className="py-16 sm:py-20 bg-stone-50/50 border-t border-stone-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-600 mb-2">
              <Sparkles size={13} />
              <span>Engineered Systems</span>
            </div>
            <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight text-[#0F0E0D]">
              RECENT PROJECTS
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 max-w-md leading-relaxed">
            Production-grade backend architectures, multi-agent AI pipelines, RAG systems, and Edge AI builds with verified metrics.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7 no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider flex items-center gap-1 mr-1.5">
              <Filter size={12} /> Filter:
            </span>
            {categories.map((cat) => {
              const count = cat === 'All' 
                ? PROJECTS.length 
                : PROJECTS.filter(p => p.category === cat).length;

              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#0F0E0D] text-white shadow-sm'
                      : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.25 rounded-full ${
                    isSelected ? 'bg-stone-700 text-white' : 'bg-stone-100 text-stone-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedProjects.map((project, idx) => {
            const isPinned = idx < 3 && selectedCategory === 'All';

            return (
              <div
                key={project.id}
                className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  {/* Thumbnail Image Container */}
                  <div className="relative h-44 sm:h-46 overflow-hidden bg-stone-100">
                    <img
                      src={project.imageThumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter saturate-[0.85] group-hover:saturate-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-white/95 text-stone-900 shadow-sm backdrop-blur-md">
                        {project.category}
                      </span>

                      {isPinned && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-stone-950 shadow-sm">
                          <Pin size={11} className="fill-stone-950" />
                          <span>Pinned</span>
                        </span>
                      )}
                    </div>

                    {/* Metric / Verified Badge */}
                    {project.metric && (
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-stone-950/85 text-amber-300 backdrop-blur-md border border-amber-400/20 shadow-sm">
                          {project.metric}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="font-display-hero text-base sm:text-[17px] text-[#0F0E0D] group-hover:text-amber-800 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-stone-100 text-stone-700 border border-stone-200/80"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-stone-50 text-stone-500">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 pb-4 pt-2 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#0F0E0D] hover:text-amber-700 transition-colors group/btn"
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                      title="View GitHub Repository"
                    >
                      <Github size={15} />
                    </a>
                  ) : (
                    <span className="text-[10px] font-medium text-stone-400">
                      System Architecture
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less Toggle Button */}
        {filteredProjects.length > 3 && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-wider text-white bg-[#0F0E0D] hover:bg-stone-800 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <span>{showAll ? 'Show Fewer Projects' : `Show More Projects (${filteredProjects.length - 3} More)`}</span>
              <ChevronDown 
                size={14} 
                className={`text-amber-400 transition-transform duration-300 ${showAll ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} 
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
