import { motion } from 'framer-motion';
import { Activity, Cpu, Gauge } from 'lucide-react';
import { skillBars, stats } from '../data/portfolioData';
import { HudPanel } from './HudPanel';

type DeveloperStatsProps = {
  title: string;
};

export function DeveloperStats({ title }: DeveloperStatsProps) {
  return (
    <HudPanel title={title} className="lg:min-h-[720px]">
      <div className="mb-5 grid grid-cols-3 gap-2">
        {[Activity, Cpu, Gauge].map((Icon, index) => (
          <div key={index} className="grid h-14 place-items-center border border-plasma/20 bg-plasma/[0.04]">
            <Icon className="h-5 w-5 text-plasma" />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {stats.map((stat) => (
          <div key={stat.label} className="border border-white/10 bg-white/[0.03] p-3">
            <p className="font-display text-[11px] uppercase text-ember">{stat.label}</p>
            <p className="mt-1 text-sm font-semibold text-frost">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {skillBars.map((skill, index) => (
          <div key={skill.label}>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-frost/80">
              <span>{skill.label}</span>
              <span>{skill.value}%</span>
            </div>
            <div className="h-2 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-ember via-plasma to-frost"
                initial={{ width: 0 }}
                animate={{ width: `${skill.value}%` }}
                transition={{ delay: 0.1 + index * 0.04, duration: 0.6, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </HudPanel>
  );
}
