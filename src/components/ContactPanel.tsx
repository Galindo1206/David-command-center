import { BriefcaseBusiness, GraduationCap, Languages } from 'lucide-react';
import type { Language } from '../data/portfolioData';
import { ui } from '../data/portfolioData';

type ContactPanelProps = {
  language: Language;
};

export function ContactPanel({ language }: ContactPanelProps) {
  const copy = ui[language];

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <div className="hud-panel">
        <BriefcaseBusiness className="mb-3 h-5 w-5 text-ember" />
        <p className="text-sm leading-6 text-frost/78">{copy.contactAvailable}</p>
      </div>
      <div className="hud-panel">
        <GraduationCap className="mb-3 h-5 w-5 text-plasma" />
        <h3 className="mb-2 font-display text-sm uppercase text-frost">{copy.education}</h3>
        <ul className="space-y-2 text-sm text-frost/76">
          {copy.educationItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="hud-panel">
        <Languages className="mb-3 h-5 w-5 text-ember" />
        <h3 className="mb-2 font-display text-sm uppercase text-frost">{copy.languages}</h3>
        <ul className="space-y-2 text-sm text-frost/76">
          {copy.languageItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
