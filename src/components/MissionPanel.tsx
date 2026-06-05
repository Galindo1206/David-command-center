import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Mail, Radar, Rocket } from 'lucide-react';
import type { Language, Mission } from '../data/portfolioData';
import { profile, ui } from '../data/portfolioData';
import { HudPanel } from './HudPanel';

type MissionPanelProps = {
  language: Language;
  mission: Mission;
};

export function MissionPanel({ language, mission }: MissionPanelProps) {
  const copy = ui[language];

  return (
    <HudPanel title={copy.missionSelect} className="min-h-[620px] lg:min-h-[720px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={mission.id}
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="grid h-full gap-5"
        >
          <div className={`mission-visual ${mission.accent === 'orange' ? 'mission-orange' : 'mission-blue'}`}>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0_47%,rgba(255,255,255,.08)_50%,transparent_53%)]" />
            <motion.div
              className="absolute h-32 w-32 rounded-full border border-plasma/50"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute h-52 w-52 rounded-full border border-ember/30"
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <Rocket className="relative z-10 h-16 w-16 text-white drop-shadow-[0_0_18px_rgba(255,255,255,.45)]" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 font-display text-xs uppercase text-frost/70">
              <Radar className="h-4 w-4 text-plasma" />
              {copy.activeMission}
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-bold uppercase text-ember">{mission.code}</p>
            <h3 className="mt-2 font-display text-3xl font-black uppercase text-white sm:text-5xl">
              {mission.title[language]}
            </h3>
            <p className="mt-4 max-w-3xl text-lg leading-7 text-frost/80">
              {mission.description[language]}
            </p>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.15fr_.85fr]">
            <div className="border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-3 font-display text-xs font-bold uppercase text-plasma">
                {copy.features}
              </p>
              <ul className="grid gap-2 text-sm text-frost/78 sm:grid-cols-2">
                {mission.features[language].map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-ember" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-3 font-display text-xs font-bold uppercase text-plasma">
                {copy.tech}
              </p>
              <div className="flex flex-wrap gap-2">
                {mission.technologies.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <a className="command-button" href={mission.github ?? profile.github} target="_blank" rel="noreferrer">
              <ExternalLink className="h-4 w-4" /> {copy.viewGithub}
            </a>
            <a className="command-button" href={`#${mission.id}`}>
              <Radar className="h-4 w-4" /> {copy.viewDetails}
            </a>
            <a className="command-button" href="/david-galindo-solis-cv.txt" download>
              <Download className="h-4 w-4" /> {copy.downloadCv}
            </a>
            <a className="command-button command-button-hot" href={`mailto:${profile.email}`}>
              <Mail className="h-4 w-4" /> {copy.contact}
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </HudPanel>
  );
}
