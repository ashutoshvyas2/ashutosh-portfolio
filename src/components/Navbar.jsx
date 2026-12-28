import React, { useState, useEffect } from 'react';
import { FileText, Sparkles, Menu, X, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { 
  isSoundEnabled, 
  toggleSound, 
  subscribeSound, 
  playChapterPop, 
  playSuccessChime 
} from '../utils/soundEffects';

export default function Navbar({ onOpenResume, activeTab = 'overview', onSelectTab }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const unsubscribeSound = subscribeSound((enabled) => setSoundOn(enabled));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribeSound();
    };
  }, []);

  const navLinks = [
    { id: 'overview', label: 'About Me' },
    { id: 'innovations', label: 'Featured Work' },
    { id: 'prototypes', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'specs', label: 'Skills & Tools' },
    { id: 'gallery', label: 'Life Outside Code' },
    { id: 'contact', label: 'Get in Touch' },
  ];

  const handleNavClick = (id) => {
    playChapterPop();
    setMobileMenuOpen(false);
    if (onSelectTab) {
      onSelectTab(id);
    }
  };

  const handleResumeClick = () => {
    playSuccessChime();
    if (onOpenResume) onOpenResume();
  };

  const handleSoundToggle = () => {
    toggleSound();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out flex justify-center px-4 sm:px-6 ${
          scrolled ? 'pt-3 pb-2' : 'pt-5 pb-3'
        }`}
      >
        <nav
          className={`flex items-center justify-between gap-2 transition-all duration-500 w-full max-w-6xl rounded-full px-4 py-2 sm:px-5 sm:py-2 ${
            scrolled
              ? 'apple-glass shadow-2xl shadow-black/80 border border-white/15'
              : 'bg-black/40 backdrop-blur-md border border-white/10'
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand & Live Status */}
          <button
            onClick={() => handleNavClick('overview')}
            className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 p-[1px] transition-transform duration-300 group-hover:scale-105 shrink-0">
              <div className="w-full h-full bg-[#090a0f] rounded-full flex items-center justify-center font-bold text-xs tracking-wider text-white">
                AG
              </div>
            </div>
            <div className="hidden sm:block whitespace-nowrap">
              <div className="font-semibold text-sm tracking-tight text-white group-hover:text-blue-400 transition-colors leading-tight">
                {personalInfo.name}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 leading-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open to Roles</span>
              </div>
            </div>
          </button>

          {/* Desktop Nav Items (excludes duplicate Contact link shown as CTA pill on right) */}
          <div className="hidden md:flex items-center gap-0.5 text-xs font-medium text-zinc-400">
            {navLinks.filter((l) => l.id !== 'contact').map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white bg-white/15 font-semibold shadow-inner border border-white/10'
                      : 'hover:text-zinc-100 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Apple Micro-Sound Toggle Button */}
            <button
              onClick={handleSoundToggle}
              title={soundOn ? 'Mute tactile sound effects' : 'Enable Apple tactile sound effects'}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              className={`p-2 rounded-full border transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center ${
                soundOn
                  ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.35)]'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              onClick={handleResumeClick}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 hover:border-white/25 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/20 transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/90 backdrop-blur-2xl md:hidden pt-24 px-6 flex flex-col justify-between pb-12 animate-in fade-in duration-200">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-semibold px-3">
              Chapters
            </p>
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 text-lg font-medium rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'text-white bg-white/10 font-semibold'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-blue-400" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            {/* Mobile Sound Toggle Row */}
            <button
              onClick={handleSoundToggle}
              className="w-full flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-zinc-300 hover:text-white cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {soundOn ? (
                  <Volume2 className="w-4 h-4 text-cyan-400" />
                ) : (
                  <VolumeX className="w-4 h-4 text-zinc-500" />
                )}
                <span>Tactile Audio Effects</span>
              </div>
              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${soundOn ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-zinc-800 text-zinc-500'}`}>
                {soundOn ? 'ON' : 'MUTED'}
              </span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleResumeClick();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/15 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>View Full Verified Resume</span>
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500 text-white font-semibold shadow-lg shadow-blue-500/30 cursor-pointer"
            >
              <span>Contact Ashutosh</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
