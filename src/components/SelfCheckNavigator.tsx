import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Heart,
  Lock,
  PhoneCall,
  RotateCcw,
  UserCheck,
  Users,
} from 'lucide-react';
import { APPLE_EASE, AppleReveal } from './MotionPrimitives';

interface SelfCheckNavigatorProps {
  onOpenCrisis: () => void;
}

type RoleId = 'myself' | 'loved-one' | 'educator';

interface GuidanceResult {
  headline: string;
  reassurance: string;
  steps: string[];
  scriptOrPrompt: string;
}

const ROLE_OPTIONS: {
  id: RoleId;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'myself',
    title: 'For Myself',
    subtitle: 'Checking habits, managing stress, or considering cutting back.',
    icon: <UserCheck className="h-5 w-5" />,
  },
  {
    id: 'loved-one',
    title: 'For Someone I Love',
    subtitle: 'Worried about a friend, partner, sibling, or family member.',
    icon: <Heart className="h-5 w-5" />,
  },
  {
    id: 'educator',
    title: 'Parent, Coach, or Educator',
    subtitle: 'Looking to protect youth proactively or respond to early warning signs.',
    icon: <Users className="h-5 w-5" />,
  },
];

const SITUATION_OPTIONS: Record<RoleId, { id: string; label: string }[]> = {
  myself: [
    { id: 'curious-stress', label: 'I rely on substances to handle stress, sleep, or pressure' },
    { id: 'cut-back', label: 'I tried to cut back on my own and found it harder than expected' },
    { id: 'urgent-help', label: 'I feel unsafe or want confidential treatment options today' },
  ],
  'loved-one': [
    { id: 'early-signs', label: 'I notice mood, sleep, or friend-group shifts and want to talk' },
    { id: 'refuses-help', label: 'They deny there is a problem or push back when I bring it up' },
    { id: 'safety-risk', label: 'I’m worried about fentanyl/counterfeit pills or overdose risk' },
  ],
  educator: [
    { id: 'proactive', label: 'I want to start preventative conversations before exposure happens' },
    { id: 'suspect-use', label: 'I suspect vaping, pills, or alcohol use and need a calm first step' },
    { id: 'campus-program', label: 'I want to equip our school or team with Naloxone & peer chapters' },
  ],
};

const GUIDANCE_MAP: Record<string, GuidanceResult> = {
  'curious-stress': {
    headline: 'Notice the pattern early—before tolerance builds.',
    reassurance:
      'Using a substance to cope with stress or sleep creates a fast feedback loop where baseline anxiety rises once it wears off. Catching this early is a sign of self-awareness.',
    steps: [
      'Track 7 days of triggers (stress, loneliness, sleep loss) without self-criticism.',
      'Try a 14-day clarity reset and replace the late-night cue with movement or structured wind-down.',
      'Speak confidentially with a primary care clinician or counselor about stress/sleep tools.',
    ],
    scriptOrPrompt:
      'Question to ask a clinician: “I’ve been leaning on substances to manage stress and sleep—what non-addictive tools or short-term counseling can help me reset?”',
  },
  'cut-back': {
    headline: 'Struggling to stop alone isn’t weakness—it’s neurobiology.',
    reassurance:
      'When receptors adapt, willpower alone faces physical cravings. Combining medical support with peer accountability dramatically increases comfort and success.',
    steps: [
      'Call SAMHSA (1-800-662-4357) for free, confidential local or telehealth outpatient options.',
      'Never stop heavy alcohol or benzodiazepine use abruptly without medical guidance.',
      'Tell one trusted person—secrecy keeps habits locked in place.',
    ],
    scriptOrPrompt:
      'Text to a trusted friend: “I’m taking a break to reset my health and could really use an ally this week. Want to grab coffee or work out instead?”',
  },
  'urgent-help': {
    headline: 'You deserve safe, compassionate care right now.',
    reassurance:
      'Confidential, judgment-free counselors and same-day treatment navigators are available 24/7 by call or text—even if you have no insurance.',
    steps: [
      'Open the 24/7 Helpline Modal below to call 1-800-662-4357 or text HOME to 741741.',
      'Ask specifically for “walk-in stabilization, telehealth MAT, or sliding-scale intake.”',
      'If you feel physically unsafe right now, call 988 or 911 immediately.',
    ],
    scriptOrPrompt:
      'When you call SAMHSA, say: “I’m looking for confidential help near my ZIP code and would like options that fit my schedule or budget.”',
  },
  'early-signs': {
    headline: 'Lead with curiosity and care—never interrogation.',
    reassurance:
      'People pull away when cornered with accusations. Calmly naming specific behaviors you’ve observed keeps the door open.',
    steps: [
      'Choose a quiet, sober moment (walk or car ride) rather than mid-conflict.',
      'Use “I notice / I care” statements focused on stress and sleep rather than labels.',
      'Offer a concrete next step together, such as calling a helpline or visiting a doctor.',
    ],
    scriptOrPrompt:
      'Say: “I’ve noticed you seem exhausted and pulled away lately, and I care about you way too much to stay quiet. What’s been feeling heaviest?”',
  },
  'refuses-help': {
    headline: 'Protect the relationship while setting healthy boundaries.',
    reassurance:
      'You cannot force someone’s insight overnight, but clear boundaries paired with steady love keep them connected to you when readiness arrives.',
    steps: [
      'Separate loving the person from enabling risky behavior (money, cover-ups).',
      'Keep Naloxone on hand if opioids or unverified pills could be involved.',
      'Join a free family support group (CRAFT, Al-Anon, Partnership to End Addiction).',
    ],
    scriptOrPrompt:
      'Boundary script: “I love you and I will always help you get safe or into care, but I can’t cover for missed responsibilities or lend cash right now.”',
  },
  'safety-risk': {
    headline: 'Prioritize overdose prevention immediately.',
    reassurance:
      'With counterfeit pills prevalent, carrying Naloxone and agreeing never to use alone can save a life while treatment conversations unfold.',
    steps: [
      'Pick up free over-the-counter Naloxone at a pharmacy or community clinic today.',
      'Review the 5-step rescue sequence in the section above so you feel confident.',
      'Encourage fentanyl test strips and share Good Samaritan legal protections.',
    ],
    scriptOrPrompt:
      'Say: “I’m not here to lecture you—I’m carrying Narcan in my bag because street pills are unpredictable and I want you alive and safe.”',
  },
  proactive: {
    headline: 'Start early with science, respect, and clear family norms.',
    reassurance:
      'Consistent, calm 5-minute conversations build stronger protection than one dramatic “big talk.”',
    steps: [
      'Explore the Age-Calibrated Parent & Educator Toolkits right below.',
      'Explain how developing brains (up to age 25) respond differently to nicotine, THC, and pills.',
      'Create a written “No-Questions-Asked Safe Ride Home” pact.',
    ],
    scriptOrPrompt:
      'Starter: “If you’re ever somewhere that feels sketchy or someone pulls out pills, text me our code word—no anger, I’ll pick you up right away.”',
  },
  'suspect-use': {
    headline: 'Stay calm, gather facts, and partner with professionals.',
    reassurance:
      'Panic triggers secrecy. A composed assessment with your pediatrician, school counselor, or adolescent specialist clarifies what’s actually happening.',
    steps: [
      'Lock away household prescription drugs and monitor alcohol cabinets.',
      'Ask open-ended questions focused on stressors (sleep, anxiety, social pressure).',
      'Schedule a confidential visit with a healthcare provider for a private teen check-in.',
    ],
    scriptOrPrompt:
      'Say: “I’m on your team and my job is keeping you healthy. Let’s talk honestly about what’s going on and bring in a counselor who gets what teens face.”',
  },
  'campus-program': {
    headline: 'Turn your school or team into a Clarity Hub.',
    reassurance:
      'Peer-led norms, visible crisis numbers, and athletic wellness partnerships measurably lower initiation rates.',
    steps: [
      'Stock campus health offices, gyms, and dorms with Naloxone kits alongside AEDs.',
      'Replace punitive-only suspension with warm clinical counseling referrals.',
      'Use our Pledge & Chapter toolkit at the bottom of this page to organize student leaders.',
    ],
    scriptOrPrompt:
      'Initiative pitch: “Let’s pair neuroscience education with peer-led recovery readiness so every student knows how to look out for their friends.”',
  },
};

export const SelfCheckNavigator: React.FC<SelfCheckNavigatorProps> = ({
  onOpenCrisis,
}) => {
  const [role, setRole] = useState<RoleId | null>(null);
  const [situation, setSituation] = useState<string | null>(null);

  const guidance = situation ? GUIDANCE_MAP[situation] : null;

  const reset = () => {
    setRole(null);
    setSituation(null);
  };

  return (
    <section
      id="support"
      className="relative bg-[#F5F5F7] py-24 sm:py-32 text-[#1D1D1F]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <AppleReveal className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0071E3] shadow-sm border border-black/5">
            <Lock className="h-3.5 w-3.5" />
            <span>100% Private · Processed Locally in Your Browser</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-apple-headline text-[#1D1D1F]">
            Where should we begin?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-[#515154]">
            Select who you’re here for to receive an immediate, tailored action plan—nothing is stored or transmitted.
          </p>
        </AppleReveal>

        <div className="rounded-[34px] bg-white p-6 sm:p-10 shadow-[0_28px_70px_-32px_rgba(0,0,0,0.12)] border border-black/6">
          {/* Step 1: Choose Role */}
          <div className="grid gap-3.5 sm:grid-cols-3">
            {ROLE_OPTIONS.map((item) => {
              const active = role === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setRole(item.id);
                    setSituation(null);
                  }}
                  className={`flex flex-col items-start rounded-2xl p-5 text-left transition-all duration-300 cursor-pointer border ${
                    active
                      ? 'border-[#0071E3] bg-[#0071E3]/[0.06] shadow-sm'
                      : 'border-black/8 bg-[#FBFBFD] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <span
                    className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
                      active ? 'bg-[#0071E3] text-white' : 'bg-white text-[#0071E3] border border-black/6'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-[15.5px] font-semibold text-[#1D1D1F]">
                    {item.title}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                    {item.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step 2: Situation Selector */}
          <AnimatePresence mode="wait">
            {role && (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: APPLE_EASE }}
                className="mt-8 border-t border-black/8 pt-7"
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
                    Step 2 · What best fits right now?
                  </p>
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
                <div className="grid gap-3">
                  {SITUATION_OPTIONS[role].map((opt) => {
                    const active = situation === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSituation(opt.id)}
                        className={`flex items-center justify-between rounded-2xl px-5 py-4 text-left text-sm font-medium transition cursor-pointer border ${
                          active
                            ? 'border-[#0071E3] bg-[#0071E3] text-white'
                            : 'border-black/8 bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EBEBF0]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step 3: Personalized Action Plan */}
          <AnimatePresence mode="wait">
            {guidance && situation && (
              <motion.div
                key={situation}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: APPLE_EASE }}
                className="mt-8 rounded-[26px] bg-[#0C0D12] p-6 sm:p-8 text-white"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#30D158]">
                  <Compass className="h-4 w-4" />
                  <span>Tailored Action Plan</span>
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold tracking-tight">
                  {guidance.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {guidance.reassurance}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {guidance.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl bg-white/[0.06] p-3.5 text-sm text-white/90"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2997FF] text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-2xl border border-[#64D2FF]/25 bg-[#64D2FF]/10 p-4 text-sm text-white/95">
                  {guidance.scriptOrPrompt}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    onClick={onOpenCrisis}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050507] transition hover:bg-[#E8F3FF] cursor-pointer"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Connect with a Live 24/7 Counselor</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
