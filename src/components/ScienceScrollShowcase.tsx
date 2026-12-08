import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2 } from 'lucide-react';
import { SCIENCE_CHAPTERS } from '../data/campaignData';
import { APPLE_EASE, AppleReveal } from './MotionPrimitives';

export const ScienceScrollShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SCIENCE_CHAPTERS[activeIndex];

  return (
    <section
      id="science"
      className="relative bg-[#0A0B0F] py-24 sm:py-32 border-t border-white/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AppleReveal className="mb-14 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#2997FF]/30 bg-[#2997FF]/10 px-3.5 py-1 text-xs font-medium text-[#64D2FF]">
            <Brain className="h-3.5 w-3.5" />
            <span>The Science of Clarity</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-apple-headline text-white leading-[1.04]">
            Understand the brain.
            <br />
            <span className="text-white/45">Reclaim the signal.</span>
          </h2>
        </AppleReveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Chapter List */}
          <div className="lg:col-span-6 space-y-4">
            {SCIENCE_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={chapter.id}
                  onClick={() => setActiveIndex(idx)}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ amount: 'some', margin: '-35% 0px -35% 0px' }}
                  className={`w-full text-left rounded-[28px] p-6 sm:p-7 transition-all duration-500 cursor-pointer border ${
                    isActive
                      ? 'bg-white/[0.06] border-white/20 shadow-[0_24px_60px_-24px_rgba(41,151,255,0.28)]'
                      : 'bg-white/[0.02] border-white/6 opacity-65 hover:opacity-90 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.16em]"
                      style={{ color: chapter.accent }}
                    >
                      {chapter.number} · {chapter.eyebrow}
                    </span>
                    <span className="text-xs font-medium text-white/45">
                      {chapter.metric}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/68">
                    {chapter.summary}
                  </p>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: APPLE_EASE }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                          {chapter.insights.map((insight) => (
                            <li
                              key={insight}
                              className="flex items-start gap-2.5 text-[13.5px] text-white/82"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0"
                                style={{ color: chapter.accent }}
                              />
                              <span>{insight}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Sticky Apple-Health Style Neural Circuit Visualizer */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[34px] border border-white/12 bg-[#050507] p-7 sm:p-9 shadow-2xl">
              {/* Dynamic ambient radial backlight */}
              <motion.div
                key={current.id + '-glow'}
                initial={{ opacity: 0.3, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: APPLE_EASE }}
                className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full blur-3xl"
                style={{ background: `${current.accent}26` }}
              />

              <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                    Neural Telemetry Model
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {current.title}
                  </p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: `${current.accent}20`,
                    color: current.accent,
                  }}
                >
                  Chapter {current.number}
                </span>
              </div>

              {/* Animated SVG Neural Signal Graph */}
              <div className="relative my-7 flex h-64 items-center justify-center rounded-2xl border border-white/8 bg-[#0B0D14] p-4 overflow-hidden">
                <svg
                  viewBox="0 0 460 200"
                  className="h-full w-full"
                  role="img"
                  aria-label="Neural dopamine and synaptic pathway visualization"
                >
                  <defs>
                    <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#64D2FF" />
                      <stop offset="50%" stopColor={current.accent} />
                      <stop offset="100%" stopColor="#30D158" />
                    </linearGradient>
                  </defs>

                  {/* Subtle Grid Lines */}
                  {[40, 80, 120, 160].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="440"
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="4 4"
                    />
                  ))}

                  {/* Baseline Reference Wave */}
                  <path
                    d="M 20 135 Q 110 120, 200 135 T 440 135"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />

                  {/* Dynamic Chapter Curve */}
                  <AnimatePresence mode="wait">
                    <motion.path
                      key={current.id}
                      initial={{ pathLength: 0, opacity: 0.3 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.0, ease: APPLE_EASE }}
                      d={
                        activeIndex === 0
                          ? 'M 20 135 C 90 135, 130 22, 195 28 C 250 34, 275 168, 345 162 C 390 158, 420 142, 440 140'
                          : activeIndex === 1
                          ? 'M 20 152 C 110 148, 175 110, 245 78 C 315 46, 385 38, 440 34'
                          : activeIndex === 2
                          ? 'M 20 132 L 110 128 L 160 18 L 205 178 L 265 44 L 320 170 L 440 138'
                          : 'M 20 168 C 95 162, 160 126, 230 92 C 300 58, 365 44, 440 38'
                      }
                      fill="none"
                      stroke="url(#signalGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </AnimatePresence>

                  {/* Animated Synaptic Nodes */}
                  {[85, 195, 315, 415].map((cx, i) => (
                    <motion.circle
                      key={`${current.id}-node-${i}`}
                      cx={cx}
                      cy={activeIndex === 0 && i === 1 ? 28 : activeIndex === 2 && i === 1 ? 85 : 105 - i * 14}
                      r="5"
                      fill={current.accent}
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.35, 1] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: i * 0.25,
                      }}
                    />
                  ))}
                </svg>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-white/45">
                  <span>Baseline Equilibrium</span>
                  <span>Prefrontal &amp; Synaptic Response</span>
                </div>
              </div>

              {/* Big Metric Highlight */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div>
                  <div
                    className="text-4xl sm:text-5xl font-semibold tracking-tight"
                    style={{ color: current.accent }}
                  >
                    {current.metric}
                  </div>
                  <p className="mt-1 text-sm text-white/75">{current.metricLabel}</p>
                </div>
                <div className="flex gap-1.5">
                  {SCIENCE_CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${ch.title}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex ? 'w-7 bg-white' : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
