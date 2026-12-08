import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon, Activity, ShieldAlert, Skull } from 'lucide-react';
import { SUBSTANCES } from '../data/campaignData';
import { APPLE_EASE, AppleReveal } from './MotionPrimitives';

export const SubstanceExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState(SUBSTANCES[0].id);
  const substance = SUBSTANCES.find((s) => s.id === selectedId) ?? SUBSTANCES[0];

  return (
    <section
      id="substances"
      className="relative bg-white py-24 sm:py-32 text-[#1D1D1F] border-t border-black/6"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AppleReveal className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
            Substance Risk Atlas
          </p>
          <h2 className="mt-3 text-4xl sm:text-6xl font-semibold tracking-apple-headline text-[#1D1D1F]">
            Know what’s actually inside.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#515154]">
            Compare how major substance classes affect brain chemistry, physical safety, and overdose thresholds—built from clinical pharmacology rather than scare tactics.
          </p>
        </AppleReveal>

        {/* Apple Segmented Control */}
        <div className="mx-auto mb-10 flex max-w-4xl flex-wrap justify-center gap-2 rounded-3xl bg-[#F5F5F7] p-2">
          {SUBSTANCES.map((item) => {
            const active = item.id === substance.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`relative rounded-2xl px-4 py-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="substance-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Substance Profile Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={substance.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: APPLE_EASE }}
            className="rounded-[34px] border border-black/8 bg-[#FBFBFD] p-7 sm:p-11 shadow-[0_30px_80px_-36px_rgba(0,0,0,0.14)]"
          >
            <div className="grid gap-9 lg:grid-cols-12">
              {/* Left Overview + Risk Meters */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: substance.accentColor }}
                    >
                      Risk Level: {substance.riskLevel}
                    </span>
                    <span className="text-xs font-medium text-[#6E6E73]">
                      {substance.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F]">
                    {substance.name}
                  </h3>
                  <p className="mt-2 text-[16px] font-medium text-[#424245]">
                    {substance.tagline}
                  </p>

                  <div className="mt-6 rounded-2xl bg-white p-5 border border-black/6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                      <Activity className="h-4 w-4" />
                      <span>Brain &amp; Body Mechanism</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#424245]">
                      {substance.mechanism}
                    </p>
                  </div>
                </div>

                {/* Animated Impact Bars */}
                <div className="mt-7 space-y-4">
                  {[
                    { label: 'Artificial Dopamine Surge', value: substance.dopamineSpike },
                    { label: 'Dependency Potential', value: substance.dependenceRisk },
                    { label: 'Acute Overdose / Harm Risk', value: substance.overdoseRisk },
                  ].map((meter) => (
                    <div key={meter.label}>
                      <div className="mb-1.5 flex justify-between text-xs font-semibold text-[#424245]">
                        <span>{meter.label}</span>
                        <span className="tabular-nums">{meter.value}/100</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/8">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${meter.value}%` }}
                          transition={{ duration: 0.75, ease: APPLE_EASE }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: substance.accentColor }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 3 Columns of Clinical Breakdown */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-5 border border-black/6">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73]">
                      Immediate Short-Term Effects
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {substance.shortTermEffects.map((effect) => (
                        <li key={effect} className="flex items-start gap-2.5 text-sm text-[#1D1D1F]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071E3]" />
                          <span>{effect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white p-5 border border-black/6">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73]">
                      Long-Term Health Impact
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {substance.longTermImpact.map((impact) => (
                        <li key={impact} className="flex items-start gap-2.5 text-sm text-[#1D1D1F]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E6E73]" />
                          <span>{impact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Emergency Signs */}
                <div className="rounded-2xl border border-[#FF453A]/25 bg-[#FF453A]/[0.05] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D70015]">
                    <Skull className="h-4 w-4" />
                    <span>Emergency Warning Signs (Call 911 Immediately)</span>
                  </div>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {substance.emergencySigns.map((sign) => (
                      <div
                        key={sign}
                        className="rounded-xl bg-white/85 p-3 text-xs font-medium leading-relaxed text-[#1D1D1F] border border-[#FF453A]/15"
                      >
                        {sign}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Counterfeit Alert if applicable */}
                {substance.counterfeitAlert && (
                  <div className="flex items-start gap-3 rounded-2xl border border-[#FF9F0A]/35 bg-[#FF9F0A]/10 p-4">
                    <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-[#B25000]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#B25000]">
                        Counterfeit Supply Warning
                      </p>
                      <p className="mt-0.5 text-sm text-[#1D1D1F]">
                        {substance.counterfeitAlert}
                      </p>
                    </div>
                  </div>
                )}

                {!substance.counterfeitAlert && (
                  <div className="flex items-start gap-3 rounded-2xl border border-[#0071E3]/20 bg-[#0071E3]/[0.06] p-4">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#0071E3]" />
                    <p className="text-sm text-[#1D1D1F]">
                      <strong>Protective Note:</strong> Mixing any depressants, stimulants, or unverified cartridges multiplies respiratory and cardiac risk unpredictably.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
