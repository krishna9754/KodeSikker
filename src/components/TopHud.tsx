import React, { useMemo, useState } from 'react';
import { ChevronDown, Globe2, Menu, Search, Volume2, VolumeX } from 'lucide-react';
import type { LanguageCategory, LanguageId, NavTab, UiLanguage, UserProgress } from '../types';
import { ALL_LANGUAGES, ALL_QUESTS } from '../data/catalog';
import { getStrings, UI_LANGUAGE_OPTIONS } from '../lib/i18n';
import { mapUiLangToSarvamCode, speakText, stopSpeaking } from '../lib/voice';

interface TopHudProps {
  progress: UserProgress;
  activeTab: NavTab;
  onOpenMenu: () => void;
  onSelectLanguage: (langId: LanguageId) => void;
  onSelectUiLanguage: (uiLang: UiLanguage) => void;
  onToggleSound: () => void;
}

const CATEGORIES: LanguageCategory[] = ['Mobile', 'Frontend', 'Backend', 'CS & Core', 'Data & Cloud'];

export const TopHud: React.FC<TopHudProps> = ({
  progress,
  activeTab,
  onOpenMenu,
  onSelectLanguage,
  onSelectUiLanguage,
  onToggleSound,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const [langQuery, setLangQuery] = useState('');
  const currentLang = ALL_LANGUAGES.find((l) => l.id === progress.selectedLanguage) ?? ALL_LANGUAGES[0];
  const t = getStrings(progress.uiLanguage);

  const filteredLangs = useMemo(() => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return ALL_LANGUAGES;
    return ALL_LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.shortName.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        l.tagline.toLowerCase().includes(q)
    );
  }, [langQuery]);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-slate-800/90 bg-[#090d16]/90 backdrop-blur-md">
      <div className="px-3 sm:px-5 py-3 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Mobile Menu Button + Current Section Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={onOpenMenu}
            className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white cursor-pointer shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="font-display font-bold text-base sm:text-lg text-white truncate">
              {t.nav[activeTab]}
            </div>
            <div className="hidden sm:block text-[11px] text-slate-400 truncate">
              Welcome, <span className="text-emerald-300 font-semibold">{progress.playerName}</span> • {currentLang.icon} {currentLang.name}
            </div>
          </div>
        </div>

        {/* Right: Tech Track Dropdown + UI Language + Voice Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Searchable Tech Track Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setLangOpen((o) => !o);
                setLangQuery('');
              }}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-900/95 border-2 border-cyan-500/50 hover:border-cyan-400 text-white text-xs sm:text-sm font-display font-bold transition cursor-pointer"
              title="Switch Language / Framework"
            >
              <Globe2 className="w-3.5 h-3.5 text-cyan-400 hidden sm:block" />
              <span>{currentLang.icon}</span>
              <span className="hidden xs:inline">{currentLang.shortName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-cyan-300" />
            </button>

            {langOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                <div className="fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-96 max-h-[75vh] flex flex-col z-50 rounded-2xl bg-[#0e1526] border-2 border-slate-700 shadow-2xl overflow-hidden">
                  <div className="p-2.5 border-b border-slate-800 bg-[#0b1020]">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        autoFocus
                        value={langQuery}
                        onChange={(e) => setLangQuery(e.target.value)}
                        placeholder="Search Next.js, Express, DSA, Python, Kotlin..."
                        className="w-full bg-[#060911] border border-slate-700 focus:border-cyan-400 focus:outline-none rounded-xl pl-8 pr-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>
                  <div className="overflow-y-auto p-2 space-y-3">
                    {CATEGORIES.map((cat) => {
                      const items = filteredLangs.filter((l) => l.category === cat);
                      if (items.length === 0) return null;
                      return (
                        <div key={cat} className="space-y-1">
                          <div className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            {cat}
                          </div>
                          {items.map((lang) => {
                            const active = lang.id === currentLang.id;
                            const qCount = ALL_QUESTS.filter((q) => lang.trackIds.includes(q.trackId)).length;
                            const doneCount = ALL_QUESTS.filter(
                              (q) => lang.trackIds.includes(q.trackId) && progress.completedQuests.includes(q.id)
                            ).length;
                            return (
                              <button
                                key={lang.id}
                                onClick={() => {
                                  onSelectLanguage(lang.id);
                                  setLangOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 transition cursor-pointer ${
                                  active
                                    ? 'bg-violet-600/25 border border-violet-400/70 text-white'
                                    : 'hover:bg-slate-800/80 text-slate-200 border border-transparent'
                                }`}
                              >
                                <span className="text-lg shrink-0">{lang.icon}</span>
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs font-display font-bold truncate">{lang.name}</div>
                                  <div className="text-[10px] text-slate-400 truncate">{lang.tagline}</div>
                                </div>
                                <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                  {doneCount}/{qCount}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* UI Language Switcher */}
          <select
            value={progress.uiLanguage ?? 'hinglish'}
            onChange={(e) => onSelectUiLanguage(e.target.value as UiLanguage)}
            aria-label="Website display language"
            className="bg-slate-900/95 border border-violet-500/50 hover:border-violet-400 focus:outline-none rounded-xl px-2 sm:px-2.5 py-2 text-xs font-display font-bold text-violet-200 cursor-pointer max-w-[110px] sm:max-w-none"
          >
            {UI_LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-slate-900 text-white">
                {opt.flag} {opt.label}
              </option>
            ))}
          </select>

          {/* Sarvam AI Voice & SFX Toggle */}
          <button
            onClick={() => {
              const nextEnabled = !progress.soundEnabled;
              onToggleSound();
              if (nextEnabled) {
                void speakText(
                  progress.uiLanguage === 'hi'
                    ? 'कोड सिक्कर वॉयस चालू है'
                    : 'Kode Sikker voice and sound enabled!',
                  mapUiLangToSarvamCode(progress.uiLanguage)
                );
              } else {
                stopSpeaking();
              }
            }}
            title={progress.soundEnabled ? 'Voice & SFX ON' : 'Muted'}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
          >
            {progress.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
            <span className="hidden xl:inline text-[11px] font-bold">
              {progress.soundEnabled ? 'Voice' : 'Muted'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
