import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { Language, Mission } from '../data/portfolioData';

type MissionCarouselProps = {
  language: Language;
  missions: Mission[];
  activeMissionId: string;
  onSelect: (id: string) => void;
};

export function MissionCarousel({
  language,
  missions,
  activeMissionId,
  onSelect,
}: MissionCarouselProps) {
  return (
    <nav className="hud-panel p-3">
      <div className="flex gap-3 overflow-x-auto pb-1">
        {missions.map((mission, index) => {
          const isActive = mission.id === activeMissionId;

          return (
            <motion.button
              key={mission.id}
              type="button"
              id={mission.id}
              onClick={() => onSelect(mission.id)}
              className={`mission-card ${isActive ? 'mission-card-active' : ''}`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-display text-[11px] font-bold uppercase text-ember">
                {mission.code}
              </span>
              <span className="mt-2 block min-h-10 text-left text-sm font-bold uppercase text-frost">
                {mission.title[language]}
              </span>
              <span className="mt-3 flex items-center justify-between gap-3 text-xs text-frost/55">
                Sector 0{index + 1}
                <ChevronRight className="h-4 w-4 text-plasma" />
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
