import { motion } from 'framer-motion';
import type { Language } from '../data/portfolioData';
import { ui } from '../data/portfolioData';

type BootScreenProps = {
  language: Language;
};

export function BootScreen({ language }: BootScreenProps) {
  const copy = ui[language];

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-void text-frost"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
    >
      <div className="absolute inset-0 bg-radial-grid" />
      <div className="scanlines absolute inset-0 opacity-40" />
      <motion.div
        className="relative w-[min(88vw,680px)] border border-plasma/30 bg-black/40 p-6 shadow-hud backdrop-blur"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="mb-6 h-1 w-full overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-plasma to-ember"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.1, ease: 'easeInOut' }}
          />
        </div>
        <div className="space-y-3 font-display text-sm uppercase text-plasma sm:text-base">
          {copy.boot.map((line, index) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.55, duration: 0.3 }}
            >
              {'>'} {line}
            </motion.p>
          ))}
        </div>
        <motion.div
          className="mt-8 border-l-2 border-ember pl-5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.85, duration: 0.35 }}
        >
          <p className="font-display text-xs font-bold uppercase text-ember sm:text-sm">
            {copy.welcome}
          </p>
          <h1 className="mt-2 font-display text-2xl font-black uppercase text-white sm:text-4xl">
            DAVID GALINDO SOLIS
          </h1>
          <p className="mt-2 text-lg font-semibold uppercase text-frost/80">
            {copy.role}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
