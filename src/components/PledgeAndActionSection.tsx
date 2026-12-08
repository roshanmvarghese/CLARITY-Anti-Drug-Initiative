import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Building,
  CheckCircle2,
  Copy,
  HeartHandshake,
  MapPin,
  PhoneCall,
  Pill,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { APPLE_EASE, AnimatedCounter, AppleReveal } from './MotionPrimitives';

interface PledgeAndActionSectionProps {
  onOpenCrisis: () => void;
}

const PLEDGE_ROLES = [
  'Youth Leader',
  'Parent & Family Ally',
  'Campus / School Chapter',
  'Workplace & Community Advocate',
];

export const PledgeAndActionSection: React.FC<PledgeAndActionSectionProps> = ({
  onOpenCrisis,
}) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [role, setRole] = useState(PLEDGE_ROLES[0]);
  const [pledged, setPledged] = useState(false);
  const [pledgeCount, setPledgeCount] = useState(148420);
  const [copiedBadge, setCopiedBadge] = useState(false);

  const handlePledge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledged) {
      setPledged(true);
      setPledgeCount((c) => c + 1);
    }
  };

  const copyShareText = async () => {
    const shareMsg = `I took the Clarity Pledge as a ${role}: choosing science over stigma, carrying awareness, and supporting drug-free futures. #ChooseClarity`;
    try {
      await navigator.clipboard.writeText(shareMsg);
      setCopiedBadge(true);
      setTimeout(() => setCopiedBadge(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      {/* SECTION: Community, Policy & Pledge */}
      <section
        id="pledge"
        className="relative overflow-hidden bg-[#050507] py-24 sm:py-32 text-white border-t border-white/8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.2)_0%,rgba(5,5,7,0)_70%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <AppleReveal className="mb-14 text-center max-w-3xl mx-auto">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-[#64D2FF]">
              <Award className="h-3.5 w-3.5" />
              <span>Join the Movement</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-apple-headline text-white">
              Make Clarity personal.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/65">
              Commit to science-backed prevention, carry overdose awareness, and help build communities where asking for help is met with dignity.
            </p>
          </AppleReveal>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Interactive Pledge Form */}
            <div className="lg:col-span-6 rounded-[32px] border border-white/12 bg-[#0D0F16] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    Global Signatories
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-white tabular-nums">
                    <AnimatedCounter value={pledgeCount} />
                  </p>
                </div>
                <span className="rounded-full bg-[#30D158]/15 px-3.5 py-1 text-xs font-semibold text-[#30D158]">
                  Live Commitment
                </span>
              </div>

              <form onSubmit={handlePledge} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="pledge-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2"
                  >
                    Your First Name or Organization
                  </label>
                  <input
                    id="pledge-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Jordan M. or Oakridge High Chapter"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#2997FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pledge-city"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2"
                  >
                    City or Campus (Optional)
                  </label>
                  <input
                    id="pledge-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Chicago, IL"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#2997FF] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                    Your Role in the Campaign
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PLEDGE_ROLES.map((r) => (
                      <button
                        type="button"
                        key={r}
                        onClick={() => setRole(r)}
                        className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer border ${
                          role === r
                            ? 'border-[#2997FF] bg-[#2997FF]/20 text-white'
                            : 'border-white/10 bg-white/[0.03] text-white/65 hover:bg-white/[0.07]'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2997FF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2997FF]/30 transition hover:bg-[#3EA3FF] cursor-pointer"
                >
                  {pledged ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Clarity Pledge Confirmed</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Sign the Clarity Pledge</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right: Apple-Wallet Style Digital Pledge Pass + Civic Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <motion.div
                animate={{ scale: pledged ? [1, 1.02, 1] : 1 }}
                transition={{ duration: 0.5, ease: APPLE_EASE }}
                className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#10182B] via-[#0B0E17] to-[#081A14] p-7 sm:p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2997FF] to-[#30D158]">
                      <ShieldCheck className="h-4 w-4 text-white" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                      Clarity Pass
                    </span>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#64D2FF]">
                    {pledged ? 'ACTIVE MEMBER' : 'LIVE PREVIEW'}
                  </span>
                </div>

                <div className="mt-7">
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {name.trim() || 'Your Name Here'}
                  </p>
                  <p className="mt-1 text-sm text-[#64D2FF] font-medium">{role}</p>
                  {city.trim() && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-white/55">
                      <MapPin className="h-3 w-3" />
                      {city}
                    </p>
                  )}
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/70">
                  “I commit to protecting developing minds, sharing verified neuroscience, replacing shame with compassion, and standing ready to save a life.”
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[11px] text-white/45">
                    ID · CLR-{String(pledgeCount).slice(-5)}
                  </span>
                  <button
                    type="button"
                    onClick={copyShareText}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#050507] cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{copiedBadge ? 'Share Text Copied!' : 'Copy Share Pledge'}</span>
                  </button>
                </div>
              </motion.div>

              {/* Community & Policy Action Strip */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                  <Pill className="h-5 w-5 text-[#64D2FF]" />
                  <h3 className="mt-3 text-base font-semibold text-white">
                    Safe Prescription Disposal
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    70% of misused prescriptions come from unlocked home cabinets. Drop unused pills at local pharmacy take-back kiosks.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                  <Building className="h-5 w-5 text-[#30D158]" />
                  <h3 className="mt-3 text-base font-semibold text-white">
                    Recovery-Ready Workplaces
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    Equip offices with Naloxone beside AEDs and guarantee confidential EAP medical leave for employees seeking care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apple-style Editorial Footer */}
      <footer className="bg-[#050507] border-t border-white/10 py-14 text-white/65">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center border-b border-white/10 pb-10">
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <ShieldCheck className="h-5 w-5 text-[#2997FF]" />
                <span className="text-base font-semibold tracking-tight">
                  CLARITY · Global Anti-Drug &amp; Recovery Initiative
                </span>
              </div>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/50">
                Educational and public-health campaign portal covering neurobiology, prevention, overdose rescue, family communication, and recovery pathways. Not a substitute for emergency medical care.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={onOpenCrisis}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050507] transition hover:bg-[#E8F3FF] cursor-pointer"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>24/7 Helplines &amp; Naloxone Guide</span>
              </button>
              <a
                href="#top"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-white hover:bg-white/10 transition"
              >
                Back to Top ↑
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45">
            <p className="flex items-center gap-1.5">
              <HeartHandshake className="h-3.5 w-3.5 text-[#30D158]" />
              <span>
                In immediate medical danger? Call <strong>911</strong> or your local emergency number immediately.
              </span>
            </p>
            <p>Choose Clarity · Live Unfiltered · © 2026 Clarity Initiative</p>
          </div>
        </div>
      </footer>
    </>
  );
};
