import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ExternalLink,
  HeartHandshake,
  Phone,
  ShieldAlert,
  X,
} from 'lucide-react';
import { HELPLINES, NALOXONE_STEPS } from '../data/campaignData';
import { APPLE_EASE } from './MotionPrimitives';

interface CrisisModalProps {
  open: boolean;
  onClose: () => void;
}

export const CrisisModal: React.FC<CrisisModalProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="crisis-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.4, ease: APPLE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-white/15 bg-[#0D0E14] p-6 sm:p-10 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close crisis modal"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-8 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#30D158]/30 bg-[#30D158]/10 px-3.5 py-1 text-xs font-medium text-[#30D158]">
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>Free · 100% Confidential · Zero Judgment</span>
              </div>
              <h2 id="crisis-modal-title" className="text-3xl sm:text-4xl font-semibold tracking-apple-headline text-white">
                Immediate Help &amp; Overdose Emergency Guide
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">
                Whether you are experiencing an urgent crisis, worried about a friend, or seeking recovery treatment right now, real human help is one call or text away.
              </p>
            </div>

            {/* Emergency 911 Banner */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#FF453A]/35 bg-[#FF453A]/10 p-5">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF453A]/20 text-[#FF453A]">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Suspected Overdose? Call 911 Immediately.
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    If someone is unresponsive, breathing slowly, or turning blue—call emergency services first and administer Naloxone (Narcan). Good Samaritan laws protect callers.
                  </p>
                </div>
              </div>
              <a
                href="tel:911"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF453A] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Phone className="h-4 w-4" />
                Call 911
              </a>
            </div>

            {/* Helpline Cards */}
            <div className="grid gap-4 sm:grid-cols-2 mb-8">
              {HELPLINES.map((line) => (
                <div
                  key={line.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64D2FF]">
                      {line.availability}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-white">
                      {line.name}
                    </h3>
                    <p className="mt-1 text-xl font-bold tracking-tight text-white">
                      {line.number}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {line.description}
                    </p>
                  </div>
                  <a
                    href={line.actionHref}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-[#050507]"
                  >
                    <span>{line.actionLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>

            {/* Quick 5-step Naloxone Reference */}
            <div className="rounded-2xl border border-white/10 bg-[#14161F] p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <AlertTriangle className="h-4 w-4 text-[#FF9F0A]" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
                  5-Step Naloxone Rescue Sequence
                </h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-5">
                {NALOXONE_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5"
                  >
                    <span className="text-xs font-bold text-[#2997FF]">
                      STEP {s.step}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-white">
                      {s.title}
                    </p>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/60">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 text-center text-xs text-white/45">
              Outside the United States? Visit{' '}
              <a
                href="https://findahelpline.com/"
                target="_blank"
                rel="noreferrer"
                className="underline text-[#64D2FF] hover:text-white"
              >
                findahelpline.com
              </a>{' '}
              for free, confidential national helplines in 130+ countries.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
