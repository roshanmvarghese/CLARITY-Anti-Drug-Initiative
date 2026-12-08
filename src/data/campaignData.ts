export interface ScienceChapter {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  accent: string;
  insights: string[];
}

export interface SubstanceProfile {
  id: string;
  name: string;
  category: string;
  tagline: string;
  riskLevel: 'Critical' | 'High' | 'Elevated';
  accentColor: string;
  dopamineSpike: number;
  dependenceRisk: number;
  overdoseRisk: number;
  mechanism: string;
  shortTermEffects: string[];
  longTermImpact: string[];
  emergencySigns: string[];
  counterfeitAlert?: string;
}

export interface CampaignPillar {
  id: string;
  area: string;
  title: string;
  subtitle: string;
  span: 'wide' | 'standard' | 'tall';
  theme: 'dark' | 'light' | 'accent';
  stats: string;
  description: string;
  actionItems: string[];
  resources: { label: string; detail: string }[];
}

export interface MythFactItem {
  id: string;
  topic: string;
  myth: string;
  fact: string;
  evidenceNote: string;
}

export interface ToolkitAudience {
  id: string;
  label: string;
  ageRange: string;
  focus: string;
  scripts: { situation: string; prompt: string }[];
  warningSigns: string[];
  protectiveHabits: string[];
}

export interface RecoveryStage {
  id: string;
  timeframe: string;
  title: string;
  brainChange: string;
  physicalMilestone: string;
  supportFocus: string;
  progress: number;
}

export interface StoryVoice {
  id: string;
  name: string;
  role: string;
  milestone: string;
  quote: string;
  story: string;
  accent: string;
}

export const HERO_METRICS = [
  { value: 25, suffix: ' yrs', label: 'Age the prefrontal cortex finishes maturing' },
  { value: 90, suffix: '%', label: 'Of substance disorders begin before age 18' },
  { value: 2, suffix: ' mg', label: 'Lethal dose threshold of illicit fentanyl' },
  { value: 24, suffix: '/7', label: 'Free, confidential treatment & crisis support' },
];

export const SCIENCE_CHAPTERS: ScienceChapter[] = [
  {
    id: 'reward',
    number: '01',
    eyebrow: 'Neurobiology',
    title: 'The Hijacked Reward Circuit',
    summary:
      'Natural rewards like movement, connection, and mastery release balanced dopamine pulses. Psychoactive substances flood the nucleus accumbens up to 10× above baseline, forcing the brain to down-regulate its own receptors.',
    metric: '10×',
    metricLabel: 'Artificial dopamine surge vs. natural reward',
    accent: '#2997FF',
    insights: [
      'D2 dopamine receptor density drops during chronic exposure, dulling everyday joy.',
      'Craving shifts from seeking pleasure to escaping chemical withdrawal.',
      'Decision-making circuits lose braking power over impulsive urges.',
    ],
  },
  {
    id: 'adolescent',
    number: '02',
    eyebrow: 'Youth Vulnerability',
    title: 'The Developing Prefrontal Window',
    summary:
      'The emotional limbic system matures years before the prefrontal cortex—the brain’s executive control center. Early substance exposure rewires synaptic pruning during the most formative decade of life.',
    metric: '4×',
    metricLabel: 'Higher dependency risk when exposure starts before 15',
    accent: '#30D158',
    insights: [
      'Myelination of judgment pathways continues into the mid-twenties.',
      'Each year substance initiation is delayed cuts lifetime disorder risk sharply.',
      'Sleep, athletics, and creative mastery reinforce resilient neural architecture.',
    ],
  },
  {
    id: 'synthetic',
    number: '03',
    eyebrow: 'Modern Threat Landscape',
    title: 'The Counterfeit & Synthetic Era',
    summary:
      'Today’s street supply is radically different from past decades. Illicitly pressed pills made to look like Adderall, Xanax, or oxycodone frequently contain unpredictable micro-hotspots of fentanyl or xylazine.',
    metric: '7 in 10',
    metricLabel: 'Counterfeit pills tested contain potentially lethal fentanyl doses',
    accent: '#FF9F0A',
    insights: [
      'A single counterfeit tablet bought on social media can carry a fatal dose.',
      'High-potency synthetic THC concentrates (70–95% THC) trigger acute psychosis risks.',
      'Fentanyl test strips and carrying naloxone save lives immediately.',
    ],
  },
  {
    id: 'neuroplasticity',
    number: '04',
    eyebrow: 'Science of Hope',
    title: 'Neuroplasticity & Full Recovery',
    summary:
      'The human brain is built to heal. Within weeks to months of stopping substance use, dopamine transporter density rebounds, gray matter volume recovers, and executive focus returns.',
    metric: '14 mos',
    metricLabel: 'Timeline where brain dopamine transporters show dramatic restoration',
    accent: '#64D2FF',
    insights: [
      'PET brain imaging confirms measurable dopamine receptor recovery after sustained abstinence.',
      'Combining evidence-based care with social belonging doubles long-term remission.',
      'Recovery is not willpower alone—it is biological restoration plus community.',
    ],
  },
];

export const SUBSTANCES: SubstanceProfile[] = [
  {
    id: 'opioids',
    name: 'Synthetic Opioids & Fentanyl',
    category: 'Central Nervous System Depressant',
    tagline: '50× stronger than heroin. Invisible in counterfeit pills.',
    riskLevel: 'Critical',
    accentColor: '#FF453A',
    dopamineSpike: 96,
    dependenceRisk: 98,
    overdoseRisk: 99,
    mechanism:
      'Binds rapidly to mu-opioid receptors in the brainstem, silencing pain perception while dangerously suppressing the brain’s automatic drive to breathe.',
    shortTermEffects: [
      'Extreme respiratory depression within minutes',
      'Pinpoint pupils, slurred speech, sudden nodding off',
      'Severe nausea, hypoxia, and loss of consciousness',
    ],
    longTermImpact: [
      'Rapid physical tolerance requiring escalating doses',
      'Painful withdrawal syndrome and receptor desensitization',
      'Hypoxic brain injury from non-fatal overdose events',
    ],
    emergencySigns: [
      'Slow, shallow, or stopped breathing',
      'Blue or gray lips and fingernails',
      'Choking, gurgling, or unresponsiveness to loud voice/sternum rub',
    ],
    counterfeitAlert:
      'Counterfeit oxycodone (M30), Percocet, and Xanax bought outside licensed pharmacies frequently contain lethal fentanyl hotspots.',
  },
  {
    id: 'stimulants',
    name: 'Stimulants & Methamphetamine',
    category: 'Neurotoxic Sympathomimetic',
    tagline: 'Triggers massive monoamine surges and vascular stress.',
    riskLevel: 'Critical',
    accentColor: '#FF9F0A',
    dopamineSpike: 94,
    dependenceRisk: 92,
    overdoseRisk: 86,
    mechanism:
      'Forces reverse transport of dopamine and norepinephrine into synapses while blocking reuptake, overdriving heart rate, blood pressure, and thermoregulation.',
    shortTermEffects: [
      'Tachycardia, hyperthermia, and dangerous blood pressure spikes',
      'Acute paranoia, agitation, and sleep deprivation',
      'Risk of sudden cardiac arrhythmia or hemorrhagic stroke',
    ],
    longTermImpact: [
      'Striatal dopamine terminal damage and severe anhedonia',
      'Stimulant-induced psychosis and cognitive memory decline',
      'Accelerated cardiovascular and dental deterioration',
    ],
    emergencySigns: [
      'Chest pain, racing irregular pulse, or collapse',
      'Extreme body temperature (>104°F) and profuse sweating or dry skin',
      'Seizures, severe panic, or hallucinatory confusion',
    ],
    counterfeitAlert:
      'Illicit "study pills" sold as Adderall on campuses have tested positive for methamphetamine and fentanyl.',
  },
  {
    id: 'cannabis',
    name: 'High-Potency THC & Vaping',
    category: 'Cannabinoid / Aerosolized Nicotine',
    tagline: 'Modern concentrates are 5–10× stronger than 1990s cannabis.',
    riskLevel: 'Elevated',
    accentColor: '#30D158',
    dopamineSpike: 64,
    dependenceRisk: 68,
    overdoseRisk: 38,
    mechanism:
      'Overactivates CB1 receptors dense in the hippocampus and prefrontal cortex, disrupting short-term memory encoding, motivation, and emotional regulation.',
    shortTermEffects: [
      'Impaired reaction time, working memory, and driving coordination',
      'Acute anxiety, panic attacks, or Cannabis Hyperemesis Syndrome',
      'Vape aerosols deliver ultrafine heavy metals & lung irritants',
    ],
    longTermImpact: [
      'Elevated risk of early-onset psychosis in genetically vulnerable youth',
      'Persistent reduction in attention span and academic/athletic drive',
      'Nicotine co-vaping locks in rapid adolescent addiction loops',
    ],
    emergencySigns: [
      'Severe cyclical vomiting and dehydration (CHS)',
      'Acute paranoid psychosis or dissociation',
      'Shortness of breath or chest tightness from illicit vape cartridges (EVALI)',
    ],
  },
  {
    id: 'benzos',
    name: 'Benzodiazepines & Counterfeit Sedatives',
    category: 'GABAergic Depressant',
    tagline: 'Fatal synergy when mixed with alcohol or opioids.',
    riskLevel: 'High',
    accentColor: '#64D2FF',
    dopamineSpike: 58,
    dependenceRisk: 88,
    overdoseRisk: 90,
    mechanism:
      'Potentiates GABA-A chloride channels across the central nervous system, causing profound sedation, amnesia, and—when combined with other depressants—respiratory arrest.',
    shortTermEffects: [
      'Anterograde amnesia ("blackouts") and impaired motor balance',
      'Paradoxical disinhibition and high-risk impulsivity',
      'Compounded respiratory shutdown when paired with alcohol or opioids',
    ],
    longTermImpact: [
      'Life-threatening withdrawal seizures if stopped abruptly without medical taper',
      'Rebound insomnia and worsened baseline anxiety disorders',
      'Chronic cognitive slowing and emotional blunting',
    ],
    emergencySigns: [
      'Unresponsiveness paired with slow breathing',
      'Extreme confusion, ataxia, or severe slurring',
      'Seizure activity during sudden withdrawal',
    ],
    counterfeitAlert:
      'Pressed street "Xanax bars" often contain designer benzodiazepines (bromazolam) mixed with fentanyl.',
  },
  {
    id: 'alcohol',
    name: 'Alcohol & Polysubstance Use',
    category: 'Systemic Depressant',
    tagline: 'Normalized in culture—yet linked to 178,000+ US deaths yearly.',
    riskLevel: 'High',
    accentColor: '#BF5AF2',
    dopamineSpike: 62,
    dependenceRisk: 79,
    overdoseRisk: 82,
    mechanism:
      'Simultaneously enhances inhibitory GABA signaling and suppresses excitatory glutamate, impairing cerebellar coordination, judgment, and vital brainstem reflexes at high BAC.',
    shortTermEffects: [
      'Impaired risk assessment, blackouts, and acute injury risk',
      'Alcohol poisoning suppresses gag reflex and breathing',
      'Toxic synergy when layered with sedatives, opioids, or stimulants',
    ],
    longTermImpact: [
      'Cortical brain thinning, hepatic steatosis/cirrhosis, and cardiomyopathy',
      'Elevated risk of seven distinct cancers including breast & esophageal',
      'Severe withdrawal risk (delirium tremens) requiring medical supervision',
    ],
    emergencySigns: [
      'Vomiting while semi-conscious or unconscious',
      'Fewer than 8 breaths per minute or pale/clammy skin',
      'Inability to wake up or hypothermia',
    ],
  },
];

export const CAMPAIGN_PILLARS: CampaignPillar[] = [
  {
    id: 'youth-prevention',
    area: '01 · Prevention & Schools',
    title: 'Youth Empowerment & Campus Resilience',
    subtitle: 'Replacing fear tactics with peer-led science, athletic culture, and real refusal skills.',
    span: 'wide',
    theme: 'dark',
    stats: '1,400+ Partner Schools & Student Chapters',
    description:
      'Evidence proves lecturing fails. Clarity equips teens and university students with neuroscience literacy, high-status social norms, and confident peer-refusal playbooks so choosing clarity feels empowering.',
    actionItems: [
      'Launch a Clarity Student Chapter with ready-to-run assembly slides and discussion prompts.',
      'Equip coaches and club advisors with early-check-in frameworks instead of punitive stigma.',
      'Run social-norm campaigns showing the overwhelming majority of teens choose to stay drug-free.',
    ],
    resources: [
      { label: 'High School Curriculum Kit', detail: '6 modular 45-min neuroscience & media-literacy sessions' },
      { label: 'Campus Naloxone & Peer Care', detail: 'Residence hall safety training and Good Samaritan awareness' },
      { label: 'Athlete Recovery & Sleep First', detail: 'Performance-focused substance education for student athletes' },
    ],
  },
  {
    id: 'harm-reduction',
    area: '02 · Crisis Response',
    title: 'Overdose Reversal & Naloxone Access',
    subtitle: 'Every bystander can carry the tool that restores breathing in under 3 minutes.',
    span: 'standard',
    theme: 'accent',
    stats: '93% Reversal Success When Administered Promptly',
    description:
      'You cannot recover if you do not survive. Rapid naloxone (Narcan) access, fentanyl test strip education, and Good Samaritan legal protections turn bystanders into lifesavers.',
    actionItems: [
      'Learn the 5-step rescue sequence below—no medical background required.',
      'Locate free over-the-counter or pharmacy naloxone distribution points near you.',
      'Know your regional Good Samaritan laws protecting callers who report an overdose.',
    ],
    resources: [
      { label: 'Naloxone Finder', detail: 'Pharmacies & community health centers offering free rescue kits' },
      { label: 'Fentanyl Test Strip Guide', detail: 'Step-by-step harm reduction education for counterfeit awareness' },
    ],
  },
  {
    id: 'neuroscience-hub',
    area: '03 · Public Education',
    title: 'Neuroscience Over Stigma',
    subtitle: 'Treating substance use disorder as a treatable brain condition, never a moral failure.',
    span: 'standard',
    theme: 'light',
    stats: '48M+ Affected Households Globally',
    description:
      'Shame drives people into secrecy; understanding drives them into care. Our educational hub translates peer-reviewed NIDA and WHO findings into visual clarity.',
    actionItems: [
      'Explore the interactive Substance Impact Explorer to compare mechanisms and risks.',
      'Share Myth vs. Science briefings with workplaces, families, and community boards.',
    ],
    resources: [
      { label: 'Visual Brain Atlas', detail: 'Interactive dopamine, prefrontal & neuroplasticity modules' },
      { label: 'Counterfeit Pill Briefing', detail: 'Visual safety guide for parents and university students' },
    ],
  },
  {
    id: 'treatment-recovery',
    area: '04 · Care & Recovery',
    title: 'Evidence-Based Treatment Pathways',
    subtitle: 'From medically supervised detox to medication-assisted care and lifelong peer community.',
    span: 'tall',
    theme: 'dark',
    stats: '22M+ People Living in Active Recovery',
    description:
      'No single path fits everyone. Modern addiction medicine combines FDA-approved medications (buprenorphine, naltrexone, methadone) with cognitive behavioral therapy, trauma care, and peer recovery coaches.',
    actionItems: [
      'Compare outpatient, residential, and telehealth recovery programs tailored to individual needs.',
      'Use our confidential navigator to prepare questions for an addiction medicine clinician.',
      'Connect with peer-led recovery communities on campus, online, and in local neighborhoods.',
    ],
    resources: [
      { label: 'FindTreatment.gov Directory', detail: 'Verified licensed clinicians, detox, and sliding-scale clinics' },
      { label: 'MAT Factsheet', detail: 'How FDA-approved medications stabilize brain chemistry & cut mortality by 50%+' },
    ],
  },
  {
    id: 'family-toolkit',
    area: '05 · Families & Educators',
    title: 'Parent, Caregiver & Teacher Toolkits',
    subtitle: 'What to say before a crisis—and how to respond with calm boundaries when you suspect use.',
    span: 'standard',
    theme: 'light',
    stats: 'Age-Calibrated Scripts (10 to 25)',
    description:
      'Parents are the single strongest protective factor against early substance initiation. We provide real scripts that replace interrogation with open, protective dialogue.',
    actionItems: [
      'Schedule low-pressure 5-minute check-ins during car rides or walks.',
      'Establish a "No-Questions-Asked Safe Ride Home" family pact for emergencies.',
      'Learn non-accusatory ways to address sudden shifts in sleep, mood, or friend circles.',
    ],
    resources: [
      { label: 'Safe Ride Family Contract', detail: 'Printable pact ensuring teens always call for help safely' },
      { label: 'Early Warning Guide', detail: 'Distinguishing normal adolescent stress from substance signals' },
    ],
  },
  {
    id: 'policy-community',
    area: '06 · Policy & Workplaces',
    title: 'Community Coalitions & Workplace Safety',
    subtitle: 'Building recovery-ready workplaces, drug take-back drives, and public health policy.',
    span: 'wide',
    theme: 'light',
    stats: '360° Civic, Workplace & Legal Action',
    description:
      'Lasting prevention happens when neighborhoods, employers, healthcare systems, and lawmakers align around safe medication disposal, mental health parity, and recovery-friendly employment.',
    actionItems: [
      'Host a quarterly unused prescription take-back drive with local pharmacies.',
      'Adopt Naloxone-ready workplace emergency kits alongside AED defibrillators.',
      'Advocate for mental health parity and school counselor funding in your district.',
    ],
    resources: [
      { label: 'Workplace Recovery Playbook', detail: 'HR policies supporting confidential leave and EAP care' },
      { label: 'Prescription Disposal Locator', detail: 'Safe drop-off kiosks to keep unused opioids out of home cabinets' },
    ],
  },
];

export const MYTHS_VS_FACTS: MythFactItem[] = [
  {
    id: 'm1',
    topic: 'Willpower vs. Biology',
    myth: '“Addiction is just a lack of willpower or moral discipline.”',
    fact: 'Substance use disorder physically alters dopamine pathways and weakens prefrontal executive control. Evidence-based medical care and community support restore brain function—just like treating diabetes or asthma.',
    evidenceNote: 'National Institute on Drug Abuse (NIDA)',
  },
  {
    id: 'm2',
    topic: 'Prescription Safety',
    myth: '“Pills from a friend’s medicine cabinet or bought online are safer than street drugs.”',
    fact: 'Over 70% of illicitly purchased pills tested by forensic labs contain potentially lethal amounts of fentanyl. Even real prescriptions taken without monitoring carry severe overdose risks.',
    evidenceNote: 'DEA Forensic Lab Surveillance',
  },
  {
    id: 'm3',
    topic: 'Naloxone Safety',
    myth: '“Giving Narcan/Naloxone to someone not on opioids will hurt them.”',
    fact: 'Naloxone is completely harmless if opioids are not present. It only blocks opioid receptors and cannot cause harm—so when in doubt during an unresponsiveness emergency, always administer it.',
    evidenceNote: 'WHO & CDC Overdose Guidelines',
  },
  {
    id: 'm4',
    topic: 'High-Potency Cannabis',
    myth: '“Cannabis is completely harmless for teens because it’s natural.”',
    fact: 'Modern vapes and dabs reach 70–95% THC. Heavy adolescent exposure alters hippocampal memory, lowers graduation rates, and sharply elevates risk for anxiety and psychosis.',
    evidenceNote: 'Lancet Psychiatry & NIH ABCD Study',
  },
  {
    id: 'm5',
    topic: 'Talking to Youth',
    myth: '“Bringing up drugs with kids might put ideas in their heads.”',
    fact: 'Youth whose parents have regular, calm, science-grounded conversations about substances are up to 50% less likely to initiate use early compared to peers with silent households.',
    evidenceNote: 'SAMHSA Prevention Research',
  },
  {
    id: 'm6',
    topic: 'Recovery Reality',
    myth: '“Once someone relapses, treatment has failed.”',
    fact: 'Relapse rates for substance disorders (40–60%) mirror other chronic medical conditions like hypertension. A setback is a signal to adjust support—not a reason to stop believing in full recovery.',
    evidenceNote: 'JAMA Chronic Care Benchmarks',
  },
];

export const TOOLKIT_AUDIENCES: ToolkitAudience[] = [
  {
    id: 'preteen',
    label: 'Ages 10–13',
    ageRange: 'Middle School Foundation',
    focus: 'Build curiosity, normalize saying no, and demystify peer & social media pressure before exposure begins.',
    scripts: [
      {
        situation: 'When they see vaping or ads online',
        prompt:
          '“Have you noticed how sleek those vape ads look? Companies design flavors to hook developing brains early. What do kids at your school think about them?”',
      },
      {
        situation: 'Creating an easy exit line',
        prompt:
          '“If anyone ever offers you something and you want an out, text me a single code word or blame me—say ‘My parent checks my phone and will ground me.’ I’ll always back you up.”',
      },
    ],
    warningSigns: [
      'Sudden secrecy around backpacks, lockers, or new online accounts',
      'Sweet chemical odors or unfamiliar USB-shaped devices',
      'Abrupt drop in enthusiasm for sports, hobbies, or trusted friends',
    ],
    protectiveHabits: [
      'Eat at least 4 unhurried family meals together weekly',
      'Keep phones charging outside bedrooms overnight',
      'Encourage 1–2 structured physical or creative communities',
    ],
  },
  {
    id: 'teen',
    label: 'Ages 14–18',
    ageRange: 'High School Autonomy',
    focus: 'Counterfeit pill awareness, stress-coping skills, and a non-punitive Safe Ride Home agreement.',
    scripts: [
      {
        situation: 'Addressing counterfeit pills & social media',
        prompt:
          '“I trust your judgment, and I also want you safe from something invisible: pills bought on Snapchat or at parties are frequently laced with fentanyl. Never take anything that didn’t come directly from a pharmacy.”',
      },
      {
        situation: 'Setting the Safe Ride Home pact',
        prompt:
          '“No matter what time it is or what’s happening, if you or a friend feel unsafe or impaired, call me. Zero lecture that night—just a safe ride home. We talk calmly the next day.”',
      },
    ],
    warningSigns: [
      'Extreme sleep-cycle inversion, bloodshot eyes, or unexplained cash flow',
      'Missing prescription medications from home cabinets',
      'Escalating irritability, isolation, or slipping academic focus',
    ],
    protectiveHabits: [
      'Lock away and regularly audit household prescription medications',
      'Teach healthy stress outlets for exam & athletic anxiety',
      'Know the parents of your teen’s closest peer group',
    ],
  },
  {
    id: 'campus',
    label: 'Ages 18–25',
    ageRange: 'University & Young Adults',
    focus: 'Study-drug myths, polysubstance risks, campus naloxone readiness, and confidential mental health care.',
    scripts: [
      {
        situation: 'Checking in on a roommate or friend',
        prompt:
          '“I’ve noticed you seem exhausted lately and under huge pressure. You don’t have to carry it with stimulants or numbing out—let’s walk over to campus health or grab food and talk.”',
      },
      {
        situation: 'Setting party safety boundaries',
        prompt:
          '“I’m keeping naloxone in my bag just in case anyone ever runs into a bad batch. Let’s look out for each other tonight and never leave a friend sleeping it off alone.”',
      },
    ],
    warningSigns: [
      'Using unprescribed stimulants to pull all-nighters',
      'Mixing alcohol with sedatives or missing classes after weekends',
      'Withdrawing from roommates, internships, or basic self-care',
    ],
    protectiveHabits: [
      'Carry a free campus naloxone nasal spray in backpacks',
      'Use university counseling centers early before burnout escalates',
      'Choose alcohol-free social nights and recovery-friendly dorm spaces',
    ],
  },
  {
    id: 'educator',
    label: 'Educators & Coaches',
    ageRange: 'Classroom & Team Leaders',
    focus: 'Early supportive intervention, restorative discipline instead of isolation, and classroom neuroscience.',
    scripts: [
      {
        situation: 'Noticing a student struggling in class',
        prompt:
          '“I care about you beyond your grades. Things have looked heavier for you the past two weeks—can I connect you with our counselor today just to have someone in your corner?”',
      },
      {
        situation: 'Team culture talk before seasons/breaks',
        prompt:
          '“Peak recovery happens in deep sleep, clean nutrition, and trusting teammates. If you ever hit a wall with stress or substance pressure, coming forward protects your spot and your future.”',
      },
    ],
    warningSigns: [
      'Repeated nurse visits, nodding off in class, or sudden grade collapse',
      'Frequent bathroom passes during periods with groups',
      'Uncharacteristic risk-taking or disengagement from team identity',
    ],
    protectiveHabits: [
      'Partner with school social workers for warm handoffs rather than suspension-only policies',
      'Integrate real neurobiology into health and biology classes',
      'Display 988 and confidential text helplines visibly in hallways',
    ],
  },
];

export const RECOVERY_TIMELINE: RecoveryStage[] = [
  {
    id: '24h',
    timeframe: 'Hours 24–72',
    title: 'Stabilization & Medical Safety',
    brainChange: 'Acute substance clearance begins; autonomic nervous system recalibrates.',
    physicalMilestone: 'Hydration, electrolyte balance, and medically guided symptom relief protect vital organs.',
    supportFocus: 'Supervised detox or clinician evaluation (critical for alcohol & benzodiazepines).',
    progress: 20,
  },
  {
    id: '30d',
    timeframe: 'Day 30',
    title: 'The Fog Lifts',
    brainChange: 'Sleep architecture (REM & deep slow-wave sleep) normalizes; acute cravings begin tapering.',
    physicalMilestone: 'Resting heart rate drops, liver enzymes improve, and morning mental clarity returns.',
    supportFocus: 'Daily structured routine, CBT skills, and peer recovery check-ins.',
    progress: 48,
  },
  {
    id: '90d',
    timeframe: 'Day 90',
    title: 'Synaptic Rewiring',
    brainChange: 'Prefrontal cortex emotional regulation strengthens; natural pleasures become rewarding again.',
    physicalMilestone: 'Sustained energy, sharper working memory, and restored immune resilience.',
    supportFocus: 'Trigger navigation, rebuilding trust with family, and purposeful goals.',
    progress: 76,
  },
  {
    id: '1y',
    timeframe: '1 Year+',
    title: 'Dopamine Restoration & Thriving',
    brainChange: 'PET neuroimaging shows near-baseline recovery of dopamine transporter binding sites.',
    physicalMilestone: 'Long-term cardiovascular, hepatic, and cognitive resilience.',
    supportFocus: 'Mentoring others, career/academic growth, and lifelong wellness habits.',
    progress: 100,
  },
];

export const STORY_VOICES: StoryVoice[] = [
  {
    id: 'maya',
    name: 'Maya R.',
    role: 'Biomedical Engineering Student · Boston',
    milestone: '3 Years Clear',
    quote: '“Nobody told me counterfeit study pills could stop a heart. Once I got real medical help, I got my mind back.”',
    story:
      'Started taking unprescribed stimulants during sophomore finals to cope with perfectionism. After a terrifying cardiac scare from a pressed pill, a campus counselor connected her with CBT and peer recovery. Today she runs a student-led Clarity chapter training 600 freshmen a year.',
    accent: '#2997FF',
  },
  {
    id: 'david',
    name: 'David & Elena T.',
    role: 'Parents & Family Advocates · Austin',
    milestone: 'Family Rebuilt',
    quote: '“Replacing interrogation with our Safe Ride Home pact saved our son’s life—and taught us how to listen.”',
    story:
      'When their 17-year-old son began withdrawing after a sports injury and opioid prescription, David and Elena shifted from punitive rules to family therapy and MAT-informed care. Today their son is two years into recovery and coaching youth track.',
    accent: '#30D158',
  },
  {
    id: 'marcus',
    name: 'Marcus K.',
    role: 'Certified Peer Recovery Specialist · Seattle',
    milestone: '5 Years Clear',
    quote: '“Naloxone kept me alive long enough to find treatment. Every breath after that has been a gift I pass forward.”',
    story:
      'Survived an accidental fentanyl overdose thanks to a coworker who carried nasal naloxone and stayed on the line with 911. Now Marcus works inside an emergency department greeting overdose survivors with compassion and same-day treatment linkage.',
    accent: '#64D2FF',
  },
];

export const NALOXONE_STEPS = [
  {
    step: '01',
    title: 'Check Responsiveness',
    detail: 'Shout their name firmly and rub the center of their chest (sternum) with your knuckles for 5 seconds. Check if breathing is slow, shallow, or absent.',
  },
  {
    step: '02',
    title: 'Call Emergency Services (911)',
    detail: 'Put your phone on speaker. Say clearly: “Someone is unresponsive and not breathing normally.” Good Samaritan laws protect callers in nearly every jurisdiction.',
  },
  {
    step: '03',
    title: 'Administer Naloxone (Narcan)',
    detail: 'Peel back the package, hold the nozzle with thumb on the plunger, insert gently into one nostril until fingers touch the nose, and press firmly. Do NOT test-spray first.',
  },
  {
    step: '04',
    title: 'Support Breathing & Recovery Position',
    detail: 'If trained and safe, give rescue breaths (1 every 5 seconds). Once breathing or if you must step away, roll them onto their side (recovery position) to keep airways clear.',
  },
  {
    step: '05',
    title: 'Wait 2–3 Minutes & Re-Dose If Needed',
    detail: 'Fentanyl may require a second dose in the other nostril after 2–3 minutes if breathing hasn’t returned. Stay until paramedics arrive, as naloxone wears off in 30–90 minutes.',
  },
];

export const HELPLINES = [
  {
    name: 'SAMHSA National Helpline (US)',
    number: '1-800-662-4357',
    availability: '24/7 · Free · Confidential · English & Spanish',
    description: 'Treatment referral and information service for individuals and families facing substance use or mental health challenges.',
    actionHref: 'tel:18006624357',
    actionLabel: 'Call 1-800-662-4357',
  },
  {
    name: '988 Suicide & Crisis Lifeline',
    number: '988',
    availability: '24/7 · Call or Text · Free & Confidential',
    description: 'Immediate support for emotional distress, substance crisis, or anyone worried about a loved one.',
    actionHref: 'tel:988',
    actionLabel: 'Call or Text 988',
  },
  {
    name: 'Crisis Text Line',
    number: 'Text HOME to 741741',
    availability: '24/7 · Silent Text Support',
    description: 'Connect instantly with a trained crisis counselor over SMS when talking out loud feels hard.',
    actionHref: 'sms:741741',
    actionLabel: 'Text 741741',
  },
  {
    name: 'Poison Control & Medication Safety',
    number: '1-800-222-1222',
    availability: '24/7 · Expert Toxicology Guidance',
    description: 'Immediate clinical guidance for accidental exposures, pill identification, or adverse drug reactions.',
    actionHref: 'tel:18002221222',
    actionLabel: 'Call 1-800-222-1222',
  },
];
