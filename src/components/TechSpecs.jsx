import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Cpu,
  Code2,
  TrendingUp,
  Briefcase,
  Search,
  Sparkles,
  Layers,
  CheckCircle2,
  Languages
} from 'lucide-react';
import { technicalSkills, personalInfo } from '../data/portfolioData';
import { playTactileClick } from '../utils/soundEffects';
import KineticProverbModal from './KineticProverbModal';

export default function TechSpecs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const bottomSentinelRef = useRef(null);
  const hasAutoTriggeredRef = useRef(false);

  // Auto-trigger kinetic proverb modal whenever user reaches the end of the Skills & Tools page
  useEffect(() => {
    // Reset trigger when user scrolls back up towards top of page
    const handleScroll = () => {
      if (window.scrollY < 300) {
        hasAutoTriggeredRef.current = false;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAutoTriggeredRef.current) {
          hasAutoTriggeredRef.current = true;
          // Smooth 250ms settle delay before launching the scroll-driven proverb pop-up
          setTimeout(() => {
            setIsModalOpen(true);
          }, 250);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px 40px 0px' }
    );

    if (bottomSentinelRef.current) {
      observer.observe(bottomSentinelRef.current);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const categories = ['All', ...technicalSkills.map((c) => c.category)];

  const filteredCategories = useMemo(() => {
    return technicalSkills
      .map((cat) => {
        const matchesCategory = selectedCategory === 'All' || cat.category === selectedCategory;
        if (!matchesCategory) return null;

        const filteredSkills = cat.skills.filter(
          (s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.level.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredSkills.length === 0 && searchQuery) return null;

        return {
          ...cat,
          skills: searchQuery ? filteredSkills : cat.skills
        };
      })
      .filter(Boolean);
  }, [searchQuery, selectedCategory]);

  return (
    <section id="specs" className="pt-28 pb-16 sm:pt-32 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5" />
          Skills & Toolkit
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Technologies I use to build.
        </h2>
        <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
          The languages, frameworks, databases, and analytical tools I rely on to turn concepts into reliable software.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-12 space-y-4 max-w-4xl mx-auto">
        {/* Search Input */}
        <div className="relative w-full max-w-md mx-auto">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search skills, tags, or levels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white placeholder-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500/60 transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playTactileClick();
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-blue-500 text-white border-blue-400/50 shadow-md shadow-blue-500/25'
                  : 'bg-white/5 text-zinc-400 border-white/5 hover:text-white hover:bg-white/10 hover:border-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Spec Matrix Columns */}
      {filteredCategories.length === 0 ? (
        <div className="apple-glass rounded-3xl p-10 text-center border border-white/10 text-zinc-400 text-sm">
          No matching skills found for "<span className="text-white font-medium">{searchQuery}</span>".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filteredCategories.map((group) => (
            <div
              key={group.category}
              className="apple-glass rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-white/20 transition-all duration-300 relative overflow-hidden flex flex-col h-full"
            >
              {/* Category Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10 mb-5">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {group.category}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{group.description}</p>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 font-mono whitespace-nowrap shrink-0">
                  {group.skills.length} {group.skills.length === 1 ? 'Spec' : 'Specs'}
                </span>
              </div>

              {/* Spec Items List */}
              <div className="space-y-2.5 flex-1">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-black/30 hover:bg-white/[0.04] border border-white/5 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition-transform" />
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                        <span className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider whitespace-nowrap">
                          {skill.tag}
                        </span>
                      </div>
                    </div>

                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/10 font-mono whitespace-nowrap shrink-0">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Multilingual Capabilities Pill Sheet */}
      <div className="mt-8 apple-glass rounded-3xl p-6 sm:p-7 border border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="flex items-center gap-3.5 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
            <Languages className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Linguistic Architecture</h4>
            <p className="text-xs text-zinc-400 mt-0.5">Multi-lingual fluency enabling clear cross-cultural collaboration</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 lg:w-auto w-full">
          {personalInfo.languages.map((lang) => (
            <div
              key={lang.name}
              className="px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs flex items-center justify-between gap-3 whitespace-nowrap"
            >
              <span className="font-semibold text-white">{lang.name}</span>
              <span className="text-zinc-400 font-mono text-[11px]">{lang.level}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Invisible Bottom Sentinel for Auto-Triggering Pop-Up at the End of Skills & Tools */}
      <div ref={bottomSentinelRef} className="mt-6 h-6 w-full pointer-events-none" aria-hidden="true" />

      {/* Scroll-Driven Kinetic Typography Proverb Pop-Up Modal */}
      <KineticProverbModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
