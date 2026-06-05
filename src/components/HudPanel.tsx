import type { ReactNode } from 'react';

type HudPanelProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function HudPanel({ title, children, className = '' }: HudPanelProps) {
  return (
    <section className={`hud-panel relative overflow-hidden ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <h2 className="font-display text-sm font-bold uppercase text-frost sm:text-base">
          {title}
        </h2>
        <span className="h-2 w-2 bg-ember shadow-[0_0_14px_rgba(255,122,24,.9)]" />
      </div>
      {children}
    </section>
  );
}
