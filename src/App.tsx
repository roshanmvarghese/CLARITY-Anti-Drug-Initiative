import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { CrisisModal } from './components/CrisisModal';
import { HeroSection } from './components/HeroSection';
import { ScienceScrollShowcase } from './components/ScienceScrollShowcase';
import { CampaignPillarsBento } from './components/CampaignPillarsBento';
import { SubstanceExplorer } from './components/SubstanceExplorer';
import { OverdoseResponseSection } from './components/OverdoseResponseSection';
import { SelfCheckNavigator } from './components/SelfCheckNavigator';
import { FamilyAndRecoverySection } from './components/FamilyAndRecoverySection';
import { PledgeAndActionSection } from './components/PledgeAndActionSection';

export const App: React.FC = () => {
  const [crisisOpen, setCrisisOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-[#F5F5F7]">
        <ScrollProgressBar />
        <Navbar onOpenCrisis={() => setCrisisOpen(true)} />
        <CrisisModal open={crisisOpen} onClose={() => setCrisisOpen(false)} />

        <main>
          <HeroSection onOpenCrisis={() => setCrisisOpen(true)} />
          <ScienceScrollShowcase />
          <CampaignPillarsBento />
          <SubstanceExplorer />
          <OverdoseResponseSection onOpenCrisis={() => setCrisisOpen(true)} />
          <SelfCheckNavigator onOpenCrisis={() => setCrisisOpen(true)} />
          <FamilyAndRecoverySection />
          <PledgeAndActionSection onOpenCrisis={() => setCrisisOpen(true)} />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
