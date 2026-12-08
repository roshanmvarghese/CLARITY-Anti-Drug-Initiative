import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  HeartPulse,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { CAMPAIGN_PILLARS, CampaignPillar } from '../data/campaignData';
import { APPLE_EASE, AppleReveal } from './MotionPrimitives';

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  'youth-prevention': <GraduationCap className="h-6 w-6" />,
  'harm-reduction': <ShieldAlert className="h-6 w-6" />,
  'neuroscience-hub': <BookOpen className="h-6 w-6" />,
  'treatment-recovery': <HeartPulse className="h-6 w-6" />,
  'family-toolkit': <Users className="h-6 w-6" />,
  'policy-community': <Building2 className="h-6 w-6" />,
};

export const CampaignPillarsBento: React.FC = () => {
  const [selected, setSelected] = useState<CampaignPillar | null>(null);

  return (
    <section
      id="pillars"
      className="relative bg-[#F5F5F7] py-24 sm:py-32 text-[#1D1D1F]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AppleReveal className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
              360° Campaign Architecture
            </p>
            <h2 className="mt-3 text-4xl sm:text-6xl font-semibold tracking-apple-headline text-[#1D1D1F] leading-[1.04]">
              Every front covered.
              <br />
              <span className="text-[#6E6E73]">From classrooms to emergency care.</span>
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-[#515154]">
            Click any pillar below to inspect actionable playbooks, school kits, family scripts, harm-reduction protocols, and community policy guides.
          </p>
        </AppleReveal>

        {/* Apple-style Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAMPAIGN_PILLARS.map((pillar, idx) => {
            const isDark = pillar.theme === 'dark';
            const isAccent = pillar.theme === 'accent';
            const spanClass =
              pillar.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <motion.button
                key={pillar.id}
                onClick={() => setSelected(pillar)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.06,
                  ease: APPLE_EASE,
                }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[30px] p-7 sm:p-8 text-left transition-shadow duration-300 cursor-pointer ${spanClass} ${
                  isDark
                    ? 'bg-[#0C0D12] text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]'
                    : isAccent
                    ? 'bg-gradient-to-br from-[#0071E3] to-[#0B4F9E] text-white shadow-[0_24px_60px_-24px_rgba(0,113,227,0.48)]'
                    : 'bg-white text-[#1D1D1F] border border-black/[0.06] shadow-[0_20px_50px_-26px_rgba(0,0,0,0.12)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isDark
                          ? 'bg-white/10 text-[#64D2FF]'
                          : isAccent
                          ? 'bg-white/15 text-white'
                          : 'bg-[#F5F5F7] text-[#0071E3]'
                      }`}
                    >
                      {PILLAR_ICONS[pillar.id]}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 ${
                        isDark || isAccent
                          ? 'bg-white/12 text-white'
                          : 'bg-[#F5F5F7] text-[#1D1D1F]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p
                    className={`mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      isDark
                        ? 'text-[#64D2FF]'
                        : isAccent
                        ? 'text-white/80'
                        : 'text-[#0071E3]'
                    }`}
                  >
                    {pillar.area}
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-[26px] font-semibold tracking-tight leading-tight">
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-3 text-[15px] leading-relaxed ${
                      isDark
                        ? 'text-white/70'
                        : isAccent
                        ? 'text-white/85'
                        : 'text-[#515154]'
                    }`}
                  >
                    {pillar.subtitle}
                  </p>
                </div>

                <div
                  className={`mt-7 flex items-center justify-between gap-4 border-t pt-4 text-xs font-medium ${
                    isDark
                      ? 'border-white/10 text-white/60'
                      : isAccent
                      ? 'border-white/20 text-white/90'
                      : 'border-black/8 text-[#6E6E73]'
                  }`}
                >
                  <span>{pillar.stats}</span>
                  <span className="shrink-0 whitespace-nowrap font-semibold group-hover:underline">
                    Open Playbook
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Pillar Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/65 p-4 backdrop-blur-lg"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="pillar-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[32px] bg-white p-7 sm:p-10 text-[#1D1D1F] shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close pillar details"
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition hover:bg-[#E5E5EA] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0071E3]">
                {selected.area}
              </span>
              <h3 id="pillar-modal-title" className="mt-2 text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                {selected.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#424245]">
                {selected.description}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73]">
                  Key Action Priorities
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.actionItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F]"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0071E3]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73]">
                  Included Toolkits &amp; Programs
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {selected.resources.map((res) => (
                    <div
                      key={res.label}
                      className="rounded-2xl border border-black/8 p-4"
                    >
                      <p className="text-sm font-semibold text-[#1D1D1F]">
                        {res.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                        {res.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
