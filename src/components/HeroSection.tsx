import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { HERO_METRICS } from '../data/campaignData';
import {
  APPLE_EASE,
  AmbientClarityCanvas,
  AnimatedCounter,
} from './MotionPrimitives';

interface HeroSectionProps {
  onOpenCrisis: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCrisis }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050507] pt-28 pb-14"
    >
      {/* Interactive Atmospheric Particle Canvas */}
      <AmbientClarityCanvas className="absolute inset-0 h-full w-full opacity-80" />

      {/* Apple-style luminous studio glow */}
      <motion.div
        style={{ scale: orbScale }}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.24)_0%,rgba(48,209,88,0.09)_45%,rgba(5,5,7,0)_72%)] blur-3xl"
      />

      {/* Main Keynote Typography */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 text-center sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#64D2FF]" />
          <span>Global Public Health · Neuroscience · Youth &amp; Recovery</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.08, ease: APPLE_EASE }}
          className="max-w-5xl text-[clamp(2.9rem,8.5vw,6.75rem)] font-semibold leading-[0.98] tracking-apple-tight text-white"
        >
          Choose{' '}
          <span className="bg-gradient-to-r from-[#64D2FF] via-[#2997FF] to-[#30D158] bg-clip-text text-transparent">
            Clarity.
          </span>
          <br />
          <span className="font-serif italic font-normal text-white/90">
            Live Unfiltered.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: APPLE_EASE }}
          className="mt-7 max-w-2xl text-[17px] sm:text-[20px] font-normal leading-relaxed text-white/68"
        >
          An evidence-first movement replacing stigma with neuroscience, protecting developing minds, equipping families, and making recovery accessible to everyone.
        </motion.p>

        {/* Primary Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.32, ease: APPLE_EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection('science')}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#2997FF] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_36px_rgba(41,151,255,0.38)] transition-all duration-300 hover:bg-[#3EA3FF] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Explore the Science</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => scrollToSection('support')}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.12] hover:border-white/35 cursor-pointer"
          >
            <span>Guided Self-Check &amp; Care</span>
          </button>

          <button
            onClick={onOpenCrisis}
            className="inline-flex items-center gap-1.5 px-4 py-3 text-[14px] font-medium text-[#64D2FF] transition hover:text-white cursor-pointer"
          >
            <span>Overdose &amp; Crisis Guide</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Metric Strip */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.45, ease: APPLE_EASE }}
        className="relative z-10 mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:p-6 backdrop-blur-xl">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="px-2 py-1">
              <div className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </div>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-snug text-white/55">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
