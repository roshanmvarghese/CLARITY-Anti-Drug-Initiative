import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronRight,
  FlipHorizontal,
  HeartPulse,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { MYTHS_VS_FACTS, NALOXONE_STEPS } from '../data/campaignData';
import { APPLE_EASE, AppleReveal } from './MotionPrimitives';

interface OverdoseResponseSectionProps {
  onOpenCrisis: () => void;
}

export const OverdoseResponseSection: React.FC<OverdoseResponseSectionProps> = ({
  onOpenCrisis,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [revealedMyths, setRevealedMyths] = useState<Record<string, boolean>>({});

  const toggleMyth = (id: string) => {
    setRevealedMyths((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="response"
      className="relative bg-[#050507] py-24 sm:py-32 text-white border-t border-white/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: Interactive Overdose & Naloxone Rescue Trainer */}
        <AppleReveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF453A]/35 bg-[#FF453A]/10 px-3.5 py-1 text-xs font-medium text-[#FF6961]">
              <Siren className="h-3.5 w-3.5" />
              <span>Emergency Harm Reduction</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-apple-headline text-white leading-[1.04]">
              Save a life in
              <br />
              <span className="text-[#64D2FF]">five calm steps.</span>
            </h2>
          </div>

          <button
            onClick={onOpenCrisis}
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white hover:text-[#050507] cursor-pointer"
          >
            <HeartPulse className="h-4 w-4 text-[#FF453A]" />
            <span>Open Instant 911 &amp; Helpline Card</span>
          </button>
        </AppleReveal>

        <div className="rounded-[34px] border border-white/12 bg-[#0D0F16] p-6 sm:p-10 shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Step Selector Pills */}
            <div className="lg:col-span-5 space-y-2.5">
              {NALOXONE_STEPS.map((s, idx) => {
                const active = idx === activeStep;
                const completed = idx < activeStep;
                return (
                  <button
                    key={s.step}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full flex items-center justify-between rounded-2xl p-4 text-left transition-all duration-300 cursor-pointer border ${
                      active
                        ? 'border-[#2997FF]/60 bg-[#2997FF]/15 shadow-lg shadow-[#2997FF]/10'
                        : 'border-white/8 bg-white/[0.025] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                          active
                            ? 'bg-[#2997FF] text-white'
                            : completed
                            ? 'bg-[#30D158]/20 text-[#30D158]'
                            : 'bg-white/10 text-white/60'
                        }`}
                      >
                        {completed ? <Check className="h-4 w-4" /> : s.step}
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold text-white">
                        {s.title}
                      </span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        active ? 'translate-x-0.5 text-[#64D2FF]' : 'text-white/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Step Interactive Display */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={NALOXONE_STEPS[activeStep].step}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.35, ease: APPLE_EASE }}
                  className="rounded-[28px] border border-white/10 bg-[#050507] p-7 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#2997FF]/15 px-3.5 py-1 text-xs font-semibold text-[#64D2FF]">
                      Step {NALOXONE_STEPS[activeStep].step} of 05
                    </span>
                    <span className="text-xs text-[#30D158] font-medium flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4" />
                      Good Samaritan Protected
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {NALOXONE_STEPS[activeStep].title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/75">
                    {NALOXONE_STEPS[activeStep].detail}
                  </p>

                  {/* Progress Indicator & Next Button */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex items-center gap-1.5">
                      {NALOXONE_STEPS.map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === activeStep
                              ? 'w-8 bg-[#2997FF]'
                              : idx < activeStep
                              ? 'w-3 bg-[#30D158]'
                              : 'w-2 bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        setActiveStep((prev) => (prev + 1) % NALOXONE_STEPS.length)
                      }
                      className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#050507] transition hover:bg-[#E8F3FF] cursor-pointer"
                    >
                      {activeStep === NALOXONE_STEPS.length - 1
                        ? 'Restart Drill'
                        : 'Next Step →'}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Part 2: Myth vs Science Interactive Flip Cards */}
        <div className="mt-24">
          <AppleReveal className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#30D158]">
              Myth vs. Evidence
            </p>
            <h3 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-apple-headline text-white">
              Tap any misconception to verify the science.
            </h3>
          </AppleReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MYTHS_VS_FACTS.map((item, idx) => {
              const isRevealed = Boolean(revealedMyths[item.id]);
              return (
                <motion.button
                  key={item.id}
                  onClick={() => toggleMyth(item.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.05, ease: APPLE_EASE }}
                  className={`group relative flex min-h-[250px] flex-col justify-between rounded-[28px] p-6 text-left transition-all duration-500 cursor-pointer border ${
                    isRevealed
                      ? 'border-[#30D158]/40 bg-[#0D1A12]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                          isRevealed
                            ? 'bg-[#30D158]/20 text-[#30D158]'
                            : 'bg-[#FF9F0A]/15 text-[#FF9F0A]'
                        }`}
                      >
                        {isRevealed ? 'Verified Science' : `Myth · ${item.topic}`}
                      </span>
                      <FlipHorizontal className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:rotate-180 group-hover:text-white" />
                    </div>

                    <AnimatePresence mode="wait">
                      {!isRevealed ? (
                        <motion.p
                          key="myth"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="mt-5 text-[18px] font-medium leading-snug text-white"
                        >
                          {item.myth}
                        </motion.p>
                      ) : (
                        <motion.p
                          key="fact"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className="mt-5 text-[14.5px] leading-relaxed text-white/88"
                        >
                          {item.fact}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-white/50">
                    <span>{isRevealed ? item.evidenceNote : 'Tap to reveal evidence'}</span>
                    <span className="font-semibold text-white/80">
                      {isRevealed ? 'Show Myth' : 'Verify →'}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
