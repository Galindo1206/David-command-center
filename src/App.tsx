import { AnimatePresence } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { BootScreen } from './components/BootScreen';
import { CommandLayout } from './components/CommandLayout';
import type { Language } from './data/portfolioData';
import { missions } from './data/portfolioData';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeMissionId, setActiveMissionId] = useState(missions[0].id);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsBooting(false), 2700);
    return () => window.clearTimeout(timer);
  }, []);

  const activeMission = useMemo(
    () => missions.find((mission) => mission.id === activeMissionId) ?? missions[0],
    [activeMissionId],
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-void text-frost">
      <div className="space-background" />
      <div className="scanlines pointer-events-none fixed inset-0 z-[1] opacity-20" />
      <AnimatePresence>{isBooting && <BootScreen language={language} />}</AnimatePresence>
      <CommandLayout
        language={language}
        onLanguageChange={setLanguage}
        activeMission={activeMission}
        onMissionChange={setActiveMissionId}
      />
    </div>
  );
}

export default App;
