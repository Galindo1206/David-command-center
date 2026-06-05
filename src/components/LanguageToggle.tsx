import type { Language } from '../data/portfolioData';

type LanguageToggleProps = {
  language: Language;
  onChange: (language: Language) => void;
};

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] p-1 shadow-hud">
      {(['es', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onChange(code)}
          className={`h-9 min-w-12 rounded-sm px-3 font-display text-sm font-bold tracking-normal transition ${
            language === code
              ? 'bg-ember text-void shadow-ember'
              : 'text-frost/70 hover:bg-white/10 hover:text-white'
          }`}
          aria-pressed={language === code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
