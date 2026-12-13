import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Code2, Copy, HelpCircle, Search, Sparkles, Tv2 } from 'lucide-react';
import { ALL_LANGUAGES, ALL_QUESTS, ALL_TRACKS } from '../data/catalog';
import { explainQuestConcepts, getBreakdownLabels } from '../lib/conceptExplainer';
import type { LanguageId, Quest, TrackId, UiLanguage } from '../types';

interface StudyNotesViewProps {
  selectedLanguage: LanguageId;
  uiLanguage?: UiLanguage;
  onSelectLanguage: (langId: LanguageId) => void;
  onOpenArena: (quest: Quest) => void;
  onOpenVideo: () => void;
}

const LEVEL_STYLES: Record<string, string> = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  Intermediate: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
  Advanced: 'bg-violet-500/15 text-violet-300 border-violet-500/35',
  Boss: 'bg-rose-500/20 text-rose-300 border-rose-500/50',
};

export const StudyNotesView: React.FC<StudyNotesViewProps> = ({
  selectedLanguage,
  uiLanguage,
  onSelectLanguage,
  onOpenArena,
  onOpenVideo,
}) => {
  const [search, setSearch] = useState('');
  const [trackFilter, setTrackFilter] = useState<'all' | TrackId>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const currentLang = ALL_LANGUAGES.find((l) => l.id === selectedLanguage) ?? ALL_LANGUAGES[0];
  const langTracks = ALL_TRACKS.filter((t) => currentLang.trackIds.includes(t.id));
  const breakdownLabels = getBreakdownLabels(uiLanguage);

  const filteredQuests = useMemo(() => {
    const base = ALL_QUESTS.filter((q) => {
      if (!currentLang.trackIds.includes(q.trackId)) return false;
      if (trackFilter !== 'all' && q.trackId !== trackFilter) return false;
      return true;
    }).sort((a, b) => a.order - b.order);

    const q = search.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.concepts.some(
          (c) =>
            c.heading.toLowerCase().includes(q) ||
            c.explanation.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q)
        )
    );
  }, [currentLang.trackIds, trackFilter, search]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <section className="game-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" /> Pure Study Mode • No Quiz • No Pressure
            </div>
            <h1 className="text-3xl font-display font-bold text-white">
              {currentLang.icon} {currentLang.name} — Study Notes &amp; Best Examples
            </h1>
            <p className="text-sm text-slate-300">
              Sirf shaanti se study karne ke liye: har topic ke concepts, <strong>kya karta hai &amp; kyu use karein</strong>, best complete example aur solved interview Q&amp;A ek hi jagah!
            </p>
          </div>
          <button
            onClick={onOpenVideo}
            className="game-btn game-btn-cyan px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Tv2 className="w-4 h-4" />
            Watch Video
          </button>
        </div>

        {/* Search + Language Switcher */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search inside ${currentLang.shortName} notes (e.g. sealed, filter, stateflow)...`}
              className="w-full bg-[#060911] border-2 border-slate-800 focus:border-emerald-400 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-sm text-white"
            />
          </div>
          <select
            value={currentLang.id}
            onChange={(e) => {
              onSelectLanguage(e.target.value as LanguageId);
              setTrackFilter('all');
            }}
            aria-label="Choose study language"
            className="bg-[#060911] border-2 border-violet-500/50 focus:border-violet-400 focus:outline-none rounded-xl px-4 py-2.5 text-sm font-display font-bold text-white cursor-pointer min-w-[210px]"
          >
            {(['Mobile', 'Frontend', 'Backend', 'CS & Core', 'Data & Cloud'] as const).map((cat) => (
              <optgroup key={cat} label={cat}>
                {ALL_LANGUAGES.filter((l) => l.category === cat).map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.icon} {lang.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Sub-track Filter Pills (e.g. Kotlin, Compose, Retrofit, Architecture) */}
        {langTracks.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTrackFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer ${
                trackFilter === 'all'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              All Tracks ({ALL_QUESTS.filter((q) => currentLang.trackIds.includes(q.trackId)).length})
            </button>
            {langTracks.map((tr) => (
              <button
                key={tr.id}
                onClick={() => setTrackFilter(tr.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer ${
                  trackFilter === tr.id
                    ? 'bg-violet-600/25 border-violet-400 text-white'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {tr.icon} {tr.name}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Pure Study Topic Cards */}
      <div className="space-y-6">
        {filteredQuests.map((quest, qIdx) => {
          const track = ALL_TRACKS.find((t) => t.id === quest.trackId);
          const breakdown = explainQuestConcepts(
            quest.challenge.solutionCode,
            quest.challenge.prompt,
            uiLanguage
          );

          return (
            <article key={quest.id} className="game-card rounded-3xl p-5 sm:p-7 space-y-5">
              {/* Topic Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-slate-400">#{qIdx + 1}</span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${LEVEL_STYLES[quest.level]}`}>
                      {quest.level}
                    </span>
                    <span className="text-xs text-slate-400">
                      {track?.icon} {track?.name}
                    </span>
                  </div>
                  <h2 className="text-2xl font-display font-bold text-white">{quest.title}</h2>
                  <p className="text-sm text-slate-300">{quest.subtitle}</p>
                </div>
                <button
                  onClick={() => onOpenArena(quest)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-violet-400 text-xs font-display font-bold text-violet-300 hover:text-white flex items-center gap-1.5 cursor-pointer transition shrink-0"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Practice Optional →
                </button>
              </div>

              {/* 1. Core Concepts */}
              <div className="space-y-4">
                {quest.concepts.map((c, idx) => {
                  const copyId = `${quest.id}-c-${idx}`;
                  return (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                      <h3 className="font-display font-bold text-base text-white">{c.heading}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{c.explanation}</p>
                      <div className="relative">
                        <button
                          onClick={() => handleCopy(copyId, c.code)}
                          className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-[11px] text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedKey === copyId ? 'Copied!' : 'Copy'}
                        </button>
                        <pre className="bg-[#060911] border border-slate-800 rounded-xl p-4 pr-20 text-xs sm:text-sm text-cyan-200 overflow-x-auto leading-relaxed">
                          <code>{c.code}</code>
                        </pre>
                      </div>
                      {c.proTip && (
                        <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                          <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                          <span>
                            <strong className="text-amber-300">Pro Tip: </strong>
                            {c.proTip}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 2. What & Why Concept Breakdown */}
              <div className="p-4 rounded-2xl bg-cyan-500/8 border border-cyan-500/30 space-y-2.5">
                <div className="text-xs font-display font-bold text-cyan-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  {breakdownLabels.title}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {breakdown.map((b, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1">
                      <div className="text-xs font-mono font-bold text-emerald-300">{b.term}</div>
                      <div className="text-xs text-slate-200 leading-snug">
                        <strong className="text-cyan-300">{breakdownLabels.whatLabel}: </strong>
                        {b.what}
                      </div>
                      <div className="text-xs text-slate-300 leading-snug">
                        <strong className="text-amber-300">{breakdownLabels.whyLabel}: </strong>
                        {b.why}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Best Complete Example */}
              <div className="p-4 rounded-2xl bg-emerald-500/8 border border-emerald-500/35 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-display font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Best Complete Example — {quest.challenge.title}
                  </div>
                  <button
                    onClick={() => handleCopy(`${quest.id}-sol`, quest.challenge.solutionCode)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-emerald-500/40 text-[11px] text-emerald-300 hover:bg-emerald-500/15 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    {copiedKey === `${quest.id}-sol` ? 'Copied!' : 'Copy Example'}
                  </button>
                </div>
                <p className="text-xs text-slate-300">{quest.challenge.prompt}</p>
                <pre className="bg-[#060911] border border-emerald-500/25 rounded-xl p-4 text-xs sm:text-sm text-emerald-200 overflow-x-auto leading-relaxed">
                  <code>{quest.challenge.solutionCode}</code>
                </pre>
              </div>

              {/* 4. Solved Interview Q&A (Read Only — No Forced Quiz!) */}
              {quest.quickCheck.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-display font-bold text-violet-300 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" />
                    Solved Interview Q&amp;A (Direct Answer for Fast Revision)
                  </div>
                  {quest.quickCheck.map((qa, qaIdx) => (
                    <div key={qaIdx} className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                      <div className="text-sm font-semibold text-white">Q: {qa.question}</div>
                      <div className="text-xs text-emerald-300">
                        <strong>Ans: </strong>
                        {qa.options[qa.correctIndex]}
                      </div>
                      <div className="text-xs text-slate-400">💡 {qa.explanation}</div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}

        {filteredQuests.length === 0 && (
          <div className="game-card rounded-3xl p-8 text-center text-sm text-slate-400">
            Is search ke liye koi study note nahi mila. Clear search karke saare notes dekho!
          </div>
        )}
      </div>
    </div>
  );
};
