import { Github, Linkedin, Mail, MapPin, RadioTower } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Language } from '../data/portfolioData';
import { profile, ui } from '../data/portfolioData';
import { HudPanel } from './HudPanel';

type ProfilePanelProps = {
  language: Language;
};

export function ProfilePanel({ language }: ProfilePanelProps) {
  const copy = ui[language];

  return (
    <HudPanel title={copy.profile} className="lg:min-h-[720px]">
      <div className="mb-5 grid place-items-center">
        <div className="avatar-core relative grid h-40 w-40 place-items-center overflow-hidden rounded-full border border-plasma/35 bg-black shadow-hud">
          <div className="absolute inset-4 z-20 rounded-full border border-ember/30" />
          <img
            src="/logofinal.png"
            alt="David Galindo Solis logo"
            className="relative z-10 h-full w-full scale-[1.55] object-cover object-center"
          />
        </div>
      </div>

      <div className="space-y-3">
        <ProfileLine label="Name" value={profile.name} />
        <ProfileLine label="Role" value={profile.role} />
        <ProfileLine label="Location" value={profile.location} icon={<MapPin className="h-4 w-4" />} />
        <ProfileLine label="English Level" value={profile.english} />
        <ProfileLine label="Status" value={profile.status} icon={<RadioTower className="h-4 w-4" />} />
        <ProfileLine label="Specialty" value={profile.specialty} />
      </div>

      <div className="mt-6 space-y-2">
        <a className="hud-link" href={profile.github} target="_blank" rel="noreferrer">
          <Github className="h-4 w-4" /> GitHub
        </a>
        <a className="hud-link" href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin className="h-4 w-4" /> LinkedIn
        </a>
        <a className="hud-link" href={`mailto:${profile.email}`}>
          <Mail className="h-4 w-4" /> {profile.email}
        </a>
      </div>

      <div className="mt-6 border border-ember/25 bg-ember/[0.06] p-4">
        <p className="font-display text-xs uppercase text-ember">{copy.systems}</p>
        <p className="mt-2 text-sm leading-6 text-frost/78">{copy.professionalProfile}</p>
      </div>
    </HudPanel>
  );
}

function ProfileLine({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
}) {
  return (
    <div className="border border-white/10 bg-white/[0.03] p-3">
      <p className="flex items-center gap-2 font-display text-[11px] uppercase text-plasma">
        {icon} {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-frost">{value}</p>
    </div>
  );
}
