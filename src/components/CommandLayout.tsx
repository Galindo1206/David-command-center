import { motion } from 'framer-motion';
import type { Language, Mission } from '../data/portfolioData';
import { missions, ui } from '../data/portfolioData';
import { ContactPanel } from './ContactPanel';
import { DeveloperStats } from './DeveloperStats';
import { LanguageToggle } from './LanguageToggle';
import { MissionCarousel } from './MissionCarousel';
import { MissionPanel } from './MissionPanel';
import { ProfilePanel } from './ProfilePanel';

type CommandLayoutProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  activeMission: Mission;
  onMissionChange: (id: string) => void;
};

export function CommandLayout({
  language,
  onLanguageChange,
  activeMission,
  onMissionChange,
}: CommandLayoutProps) {
  const copy = ui[language];

  return (
    <motion.main
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1800px] flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <header className="flex flex-col gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-xs font-bold uppercase text-ember">{copy.welcome}</p>
          <h1 className="mt-1 font-display text-2xl font-black uppercase text-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-2 text-sm font-semibold uppercase text-plasma sm:text-base">
            David Galindo Solis / {copy.role}
          </p>
        </div>
        <LanguageToggle language={language} onChange={onLanguageChange} />
      </header>

      <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
        <DeveloperStats title={copy.stats} />
        <MissionPanel language={language} mission={activeMission} />
        <ProfilePanel language={language} />
      </div>

      <MissionCarousel
        language={language}
        missions={missions}
        activeMissionId={activeMission.id}
        onSelect={onMissionChange}
      />

      <ContactPanel language={language} />
    </motion.main>
  );
}
