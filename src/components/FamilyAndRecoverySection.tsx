import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  HeartHandshake,
  MessageSquareHeart,
  Quote,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  RECOVERY_TIMELINE,
  STORY_VOICES,
  TOOLKIT_AUDIENCES,
} from '../data/campaignData';
import { APPLE_EASE, AppleReveal } from './MotionPrimitives';

export const FamilyAndRecoverySection: React.FC = () => {
  const [audienceId, setAudienceId] = useState(TOOLKIT_AUDIENCES[0].id);
  const [recoveryIdx, setRecoveryIdx] = useState(3);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const audience =
    TOOLKIT_AUDIENCES.find((a) => a.id === audienceId) ?? TOOLKIT_AUDIENCES[0];
  const stage = RECOVERY_TIMELINE[recoveryIdx];

  const copyScript = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <>
      {/* SECTION A: Families, Parents & Educators Toolkit (Light Ceramic Surface) */}
      <section
        id="toolkits"
        className="relative bg-white py-24 sm:py-32 text-[#1D1D1F] border-t border-black/6"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AppleReveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-3.5 py-1 text-xs font-semibold text-[#0071E3]">
                <MessageSquareHeart className="h-3.5 w-3.5" />
                <span>Families &amp; Educators Hub</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-semibold tracking-apple-headline text-[#1D1D1F] leading-[1.04]">
                What to say.
                <br />
                <span className="text-[#6E6E73]">Before it’s urgent.</span>
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-relaxed text-[#515154]">
              Select an age group or role to view real conversation starters, subtle early warning signs, and evidence-backed protective habits.
            </p>
          </AppleReveal>

          {/* Segmented Tabs */}
          <div className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#F5F5F7] p-1.5">
            {TOOLKIT_AUDIENCES.map((item) => {
              const active = item.id === audience.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAudienceId(item.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="toolkit-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-white shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={audience.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: APPLE_EASE }}
              className="grid gap-6 lg:grid-cols-12"
            >
              {/* Conversation Scripts */}
              <div className="lg:col-span-7 rounded-[30px] border border-black/8 bg-[#FBFBFD] p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0071E3]">
                  {audience.ageRange}
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-[#1D1D1F]">
                  {audience.focus}
                </h3>

                <div className="mt-6 space-y-4">
                  {audience.scripts.map((s, idx) => {
                    const copyId = `${audience.id}-${idx}`;
                    const copied = copiedKey === copyId;
                    return (
                      <div
                        key={s.situation}
                        className="rounded-2xl bg-white p-5 border border-black/6 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                            {s.situation}
                          </span>
                          <button
                            onClick={() => copyScript(copyId, s.prompt)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#1D1D1F] transition hover:bg-[#E5E5EA] cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3 text-[#248A3D]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy Script</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#1D1D1F]">
                          {s.prompt}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Warning Signs & Protective Habits */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="rounded-[28px] border border-black/8 bg-[#FFF9F2] p-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B25000]">
                    Early Warning Signals
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {audience.warningSigns.map((sign) => (
                      <li key={sign} className="flex items-start gap-2.5 text-sm text-[#1D1D1F]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF9F0A]" />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[28px] border border-black/8 bg-[#F2FBF5] p-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1D7A34]">
                    Daily Protective Habits
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {audience.protectiveHabits.map((habit) => (
                      <li key={habit} className="flex items-start gap-2.5 text-sm text-[#1D1D1F]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#248A3D]" />
                        <span>{habit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION B: Brain Healing Timeline & Voices of Clarity (Dark Editorial Surface) */}
      <section className="relative bg-[#0A0B0F] py-24 sm:py-32 text-white border-t border-white/8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AppleReveal className="mb-12 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#30D158]/30 bg-[#30D158]/10 px-3.5 py-1 text-xs font-medium text-[#30D158]">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Recovery &amp; Neuroplasticity</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-apple-headline text-white leading-[1.04]">
              Recovery isn’t a mystery.
              <br />
              <span className="text-white/45">It’s measurable healing.</span>
            </h2>
          </AppleReveal>

          {/* Interactive Recovery Timeline */}
          <div className="rounded-[34px] border border-white/12 bg-[#050507] p-6 sm:p-10 shadow-2xl">
            <div className="grid gap-3 sm:grid-cols-4 mb-8">
              {RECOVERY_TIMELINE.map((item, idx) => {
                const active = idx === recoveryIdx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setRecoveryIdx(idx)}
                    className={`rounded-2xl p-4 text-left transition-all cursor-pointer border ${
                      active
                        ? 'border-[#30D158]/60 bg-[#30D158]/12'
                        : 'border-white/8 bg-white/[0.025] hover:bg-white/[0.05]'
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#30D158]">
                      {item.timeframe}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: APPLE_EASE }}
                className="grid gap-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64D2FF]">
                      Brain &amp; Synaptic Shift
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      {stage.brainChange}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#30D158]">
                      Physical Restoration
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      {stage.physicalMilestone}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF9F0A]">
                      Care &amp; Support Focus
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      {stage.supportFocus}
                    </p>
                  </div>
                </div>

                {/* Circular / Linear Neural Restoration Gauge */}
                <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Neural Clarity Index
                    </span>
                    <span className="text-2xl font-semibold text-[#30D158] tabular-nums">
                      {stage.progress}%
                    </span>
                  </div>
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.progress}%` }}
                      transition={{ duration: 0.8, ease: APPLE_EASE }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2997FF] via-[#64D2FF] to-[#30D158]"
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-white/55">
                    Illustrative neuroplastic recovery milestone based on clinical neuroimaging trajectories.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Voices of Clarity */}
          <div className="mt-20">
            <AppleReveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#64D2FF]">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  <span>Voices of Clarity</span>
                </div>
                <h3 className="text-3xl sm:text-5xl font-semibold tracking-apple-headline text-white">
                  Real lives reclaimed.
                </h3>
              </div>
              <p className="text-sm text-white/55">
                Composite advocacy profiles inspired by lived recovery journeys.
              </p>
            </AppleReveal>

            <div className="grid gap-5 md:grid-cols-3">
              {STORY_VOICES.map((voice, idx) => (
                <motion.article
                  key={voice.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: APPLE_EASE }}
                  className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/[0.03] p-7 hover:border-white/20 transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="rounded-full px-3 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: `${voice.accent}22`,
                          color: voice.accent,
                        }}
                      >
                        {voice.milestone}
                      </span>
                      <Quote className="h-5 w-5 text-white/25" />
                    </div>
                    <p className="mt-5 text-[17px] font-medium leading-snug text-white">
                      {voice.quote}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-white/65">
                      {voice.story}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">{voice.name}</p>
                      <p className="text-xs text-white/50">{voice.role}</p>
                    </div>
                    <Sparkles className="h-4 w-4 text-white/30" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
