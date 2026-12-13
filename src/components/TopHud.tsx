import React, { useMemo, useState } from 'react';
import {
  Flame,
  Heart,
  ShieldCheck,
  Volume2,
  VolumeX,
  Zap,
  Map,
  FileCode2,
  Award,
  Rocket,
  Bug,
  Cloud,
  ChevronDown,
  Globe2,
  Search,
  Tv2,
  BookOpen,
} from 'lucide-react';
import type { LanguageCategory, LanguageId, NavTab, UiLanguage, UserProgress } from '../types';
import { getLevelInfo } from '../lib/firebaseSync';
import { ALL_LANGUAGES, ALL_QUESTS } from '../data/catalog';
import { getStrings, UI_LANGUAGE_OPTIONS } from '../lib/i18n';
import { mapUiLangToSarvamCode, speakText, stopSpeaking } from '../lib/voice';

interface TopHudProps {
  progress: UserProgress;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onSelectLanguage: (langId: LanguageId) => void;
  onSelectUiLanguage: (uiLang: UiLanguage) => void;
  onToggleSound: () => void;
  onRefillHearts: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'map', label: 'Quest Map', icon: <Map className="w-4 h-4" /> },
  { id: 'study', label: 'Study Notes', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'arena', label: 'Code Arena', icon: <FileCode2 className="w-4 h-4" /> },
  { id: 'videos', label: 'Videos', icon: <Tv2 className="w-4 h-4" /> },
  { id: 'exams', label: 'Pro Tests', icon: <Award className="w-4 h-4" /> },
  { id: 'projects', label: 'Projects', icon: <Rocket className="w-4 h-4" /> },
  { id: 'bughunt', label: 'Bug Hunt', icon: <Bug className="w-4 h-4" /> },
  { id: 'firebase', label: 'Cloud Data', icon: <Cloud className="w-4 h-4" /> },
];

const CATEGORIES: LanguageCategory[] = ['Mobile', 'Frontend', 'Backend', 'CS & Core', 'Data & Cloud'];

export const TopHud: React.FC<TopHudProps> = ({
  progress,
  activeTab,
  onSelectTab,
  onSelectLanguage,
  onSelectUiLanguage,
  onToggleSound,
  onRefillHearts,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const [langQuery, setLangQuery] = useState('');
  const lvl = getLevelInfo(progress.xp);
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
    <header className="sticky top-0 z-40 border-b-2 border-slate-800/90 bg-[#090d16]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand + Level Badge */}
          <button
            onClick={() => onSelectTab('map')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-violet-600/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-[10px] bg-[#0e1424] flex items-center justify-center font-display font-bold text-lg text-emerald-300">
                KS
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg tracking-wide text-white">
                  KODE <span className="text-emerald-400">SIKKER</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/40">
                  {ALL_LANGUAGES.length} Tracks
                </span>
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>LVL {lvl.level}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-300 font-medium">{lvl.title}</span>
              </div>
            </div>
          </button>

          {/* Player Stats HUD + Searchable Language Dropdown */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
            <div className="relative">
              <button
                onClick={() => {
                  setLangOpen((o) => !o);
                  setLangQuery('');
                }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/95 border-2 border-cyan-500/50 hover:border-cyan-400 text-white text-xs sm:text-sm font-display font-bold transition cursor-pointer shadow-md shadow-cyan-500/10"
                title="Switch Language / Framework"
              >
                <Globe2 className="w-4 h-4 text-cyan-400 hidden sm:block" />
                <span>{currentLang.icon}</span>
                <span>{currentLang.shortName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-cyan-300" />
              </button>

              {langOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                  <div className="fixed left-3 right-3 top-20 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-96 max-h-[75vh] flex flex-col z-50 rounded-2xl bg-[#0e1526] border-2 border-slate-700 shadow-2xl overflow-hidden">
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
                      {filteredLangs.length === 0 && (
                        <div className="text-center py-6 text-xs text-slate-400">
                          No matching language found for &ldquo;{langQuery}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Website UI Language Switcher (Hinglish, English, Hindi, Tamil, Telugu, etc.) */}
            <select
              value={progress.uiLanguage ?? 'hinglish'}
              onChange={(e) => onSelectUiLanguage(e.target.value as UiLanguage)}
              aria-label="Website display language"
              title="Change website language (Hinglish, English, Hindi, Tamil, Telugu...)"
              className="bg-slate-900/95 border border-violet-500/50 hover:border-violet-400 focus:outline-none rounded-xl px-2 sm:px-2.5 py-1.5 text-xs font-display font-bold text-violet-200 cursor-pointer max-w-[130px] sm:max-w-none"
            >
              {UI_LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-slate-900 text-white">
                  {opt.flag} {opt.label}
                </option>
              ))}
            </select>

            {/* XP Bar */}
            <div className="hidden lg:flex flex-col gap-1 min-w-[150px] bg-slate-900/90 border border-slate-700/70 rounded-xl px-3 py-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="flex items-center gap-1 text-amber-300">
                  <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {progress.xp} XP
                </span>
                <span className="text-slate-400">
                  {lvl.currentXp}/{lvl.neededXp}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full xp-bar-fill rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(4, lvl.percent)}%` }}
                />
              </div>
            </div>

            {/* Streak */}
            <div
              title="Daily study streak"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/35 text-amber-300 font-display font-bold text-sm"
            >
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
              {progress.streak}d
            </div>

            {/* Hearts */}
            <button
              onClick={onRefillHearts}
              title={progress.hearts < progress.maxHearts ? 'Click to refill hearts!' : 'Full hearts'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 font-display font-bold text-sm hover:bg-rose-500/20 transition cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              {progress.hearts}/{progress.maxHearts}
            </button>

            {/* Voice & SFX Toggle */}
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
              title={progress.soundEnabled ? 'Voice & SFX ON (click to mute)' : 'Voice & SFX OFF (click to enable)'}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition cursor-pointer"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500" />
              )}
              <span className="hidden xl:inline text-[11px] font-bold">
                {progress.soundEnabled ? 'Voice ON' : 'Muted'}
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-display font-semibold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-violet-600/90 text-white border-b-2 border-violet-300 shadow-md shadow-violet-600/30'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                {item.icon}
                {t.nav[item.id]}
                {item.id === 'firebase' && progress.firebaseEnabled && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 ml-0.5" title="Firebase Connected" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
