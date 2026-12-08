import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, PhoneCall, ShieldCheck, X } from 'lucide-react';
import { APPLE_EASE } from './MotionPrimitives';

interface NavbarProps {
  onOpenCrisis: () => void;
}

const NAV_LINKS = [
  { id: 'science', label: 'Neuroscience' },
  { id: 'pillars', label: 'All Areas' },
  { id: 'substances', label: 'Substances' },
  { id: 'response', label: 'Overdose Rescue' },
  { id: 'support', label: 'Support' },
  { id: 'toolkits', label: 'Families & Recovery' },
  { id: 'pledge', label: 'Pledge' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCrisis }) => {
  const [activeId, setActiveId] = useState<string>('science');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 900) {
        setActiveId(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'apple-glass-dark border-b border-white/10 py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-white focus:outline-none"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2997FF] to-[#30D158] shadow-lg shadow-[#2997FF]/25 transition-transform duration-300 group-hover:scale-105">
              <ShieldCheck className="h-4 w-4 text-white" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-tight text-white">
                CLARITY
              </span>
              <span className="text-[10px] font-medium tracking-[0.16em] text-white/55 uppercase">
                Anti-Drug Initiative
              </span>
            </div>
          </a>

          {/* Desktop Apple-style Pill Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 shrink-0"
          >
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 cursor-pointer ${
                    active ? 'text-white' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/14 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenCrisis}
              className="group relative inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-white px-3.5 sm:px-4 py-2 text-[12px] sm:text-[12.5px] font-semibold text-[#050507] shadow-[0_0_24px_rgba(41,151,255,0.28)] transition-all duration-300 hover:bg-[#E8F3FF] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30D158] opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#30D158]" />
              </span>
              <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#050507]" />
              <span className="sm:hidden">24/7 Help</span>
              <span className="hidden sm:inline">24/7 Confidential Help</span>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Frosted Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            className="fixed inset-x-0 top-16 z-40 mx-4 rounded-3xl border border-white/15 apple-glass-dark p-5 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-medium text-white/85 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-white/35">↗</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
