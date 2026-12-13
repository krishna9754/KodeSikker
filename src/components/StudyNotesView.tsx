import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  HelpCircle,
  LayoutList,
  Search,
  Sparkles,
  Tv2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_LANGUAGES, ALL_QUESTS, ALL_TRACKS } from '../data/catalog';
import { DEEP_FOUNDATION_CHAPTERS } from '../data/deepNotes';
import { getFullSyllabus } from '../data/fullSyllabus';
import { explainQuestConcepts, getBreakdownLabels } from '../lib/conceptExplainer';
import { getStrings } from '../lib/i18n';
import { mapUiLangToSarvamCode, speakText, stopSpeaking } from '../lib/voice';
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
  const [trackFilter, setTrackFilter] = useState<'all' | 'zero' | TrackId>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [viewAll, setViewAll] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const currentLang = ALL_LANGUAGES.find((l) => l.id === selectedLanguage) ?? ALL_LANGUAGES[0];
  const langTracks = ALL_TRACKS.filter((t) => currentLang.trackIds.includes(t.id));
  const breakdownLabels = getBreakdownLabels(uiLanguage);
  const t = getStrings(uiLanguage);
  const showListenBtn = uiLanguage === 'en' || uiLanguage === 'hi';
  const syllabus = useMemo(
    () => getFullSyllabus(currentLang.id, currentLang.name, uiLanguage),
    [currentLang.id, currentLang.name, uiLanguage]
  );
  const isEnglish = uiLanguage === 'en';

  const zeroChapters = useMemo(
    () => DEEP_FOUNDATION_CHAPTERS.filter((ch) => ch.lang === selectedLanguage),
    [selectedLanguage]
  );

  const filteredQuests = useMemo(() => {
    if (trackFilter === 'zero') return [];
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

  useEffect(() => {
    setPageIdx(0);
    stopSpeaking();
    setSpeakingId(null);
  }, [selectedLanguage, trackFilter, search]);

  const totalPages = filteredQuests.length;
  const safePageIdx = Math.min(pageIdx, Math.max(0, totalPages - 1));
  const visibleQuests = viewAll
    ? filteredQuests
    : filteredQuests.slice(safePageIdx, safePageIdx + 1);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1500);
  };

  const handleSpeak = (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    void speakText(text, mapUiLangToSarvamCode(uiLanguage));
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      {/* Compact Header */}
      <section className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" /> {t.study.badge}
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
              {currentLang.icon} {currentLang.name} — Complete Syllabus
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              {t.study.compactSub}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setViewAll((v) => !v)}
              className="game-btn game-btn-ghost px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <LayoutList className="w-4 h-4" />
              {viewAll ? t.study.pageMode : `${t.study.viewAll} (${totalPages})`}
            </button>
            <button
              onClick={onOpenVideo}
              className="game-btn game-btn-cyan px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Tv2 className="w-4 h-4" />
              {t.nav.videos}
            </button>
          </div>
        </div>

        {/* Search + Language Switcher */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search topic inside ${currentLang.shortName}...`}
              className="w-full bg-[#060911] border-2 border-slate-800 focus:border-emerald-400 focus:outline-none rounded-xl pl-10 pr-4 py-2 text-sm text-white"
            />
          </div>
          <select
            value={currentLang.id}
            onChange={(e) => {
              onSelectLanguage(e.target.value as LanguageId);
              setTrackFilter('all');
            }}
            aria-label="Choose study language"
            className="bg-[#060911] border-2 border-violet-500/50 focus:border-violet-400 focus:outline-none rounded-xl px-4 py-2 text-sm font-display font-bold text-white cursor-pointer min-w-[210px]"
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

        {/* Track Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {zeroChapters.length > 0 && (
            <button
              onClick={() => setTrackFilter('zero')}
              className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer ${
                trackFilter === 'zero'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-slate-900/70 border-slate-800 text-amber-200/80 hover:border-amber-400/50'
              }`}
            >
              🌱 {t.study.startFromZero} ({zeroChapters.length})
            </button>
          )}
          <button
            onClick={() => setTrackFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer ${
              trackFilter === 'all'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {t.study.allTopics} ({ALL_QUESTS.filter((q) => currentLang.trackIds.includes(q.trackId)).length})
          </button>
          {langTracks.map((tr) => (
            <button
              key={tr.id}
              onClick={() => setTrackFilter(tr.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer ${
                trackFilter === tr.id
                  ? 'bg-violet-600/25 border-violet-400 text-white'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tr.icon} {tr.name}
            </button>
          ))}
        </div>
      </section>

      {/* COMPLETE BASIC -> ADVANCED SYLLABUS ROADMAP FOR EVERY LANGUAGE */}
      {trackFilter === 'all' && !viewAll && safePageIdx === 0 && (
        <section className="game-card rounded-3xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-emerald-300">
              🗺️ {t.study.basicsHeading} — {currentLang.name}
            </h2>
            <span className="text-[11px] font-mono text-slate-400">
              {isEnglish ? 'Complete 4-Stage Mastery Map' : 'Zero → Production Complete Map'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {syllabus.map((stage) => (
              <div key={stage.level} className="p-3.5 rounded-2xl bg-slate-900/75 border border-slate-800 space-y-2">
                <div className="text-xs font-display font-bold text-cyan-300">{stage.level}</div>
                <p className="text-[11px] text-slate-400 leading-snug">{stage.summary}</p>
                <ul className="space-y-1">
                  {stage.topics.map((topic) => (
                    <li key={topic} className="text-[11px] text-slate-200 flex items-start gap-1.5">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ZERO-TO-HERO ABSOLUTE BEGINNER CHAPTERS */}
      {(trackFilter === 'zero' || (trackFilter === 'all' && !viewAll && safePageIdx === 0)) &&
        zeroChapters.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-amber-300">
                🌱 {t.study.startFromZero} (Hello World → OOP)
              </h2>
              {trackFilter === 'all' && (
                <button
                  onClick={() => setTrackFilter('zero')}
                  className="text-xs text-cyan-400 hover:underline cursor-pointer"
                >
                  {t.study.openFullBasics} ({zeroChapters.length}) →
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(trackFilter === 'zero' ? zeroChapters : zeroChapters.slice(0, 2)).map((ch) => (
                <div key={ch.id} className="game-card rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        {ch.stage}
                      </span>
                      <h3 className="font-display font-bold text-base text-white">{ch.title}</h3>
                    </div>
                    {showListenBtn && (
                      <button
                        onClick={() =>
                          handleSpeak(ch.id, `${ch.title}. ${ch.summary}. ${ch.whatItDoes}. ${ch.whyUseIt}`)
                        }
                        className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-emerald-300 hover:text-white cursor-pointer shrink-0"
                        title="Listen aloud"
                      >
                        {speakingId === ch.id ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-slate-300">
                    {isEnglish ? ch.summaryEn ?? ch.summary : ch.summary}
                  </p>
                  <pre className="bg-[#060911] border border-slate-800 rounded-xl p-3 text-xs text-cyan-200 overflow-x-auto">
                    <code>{ch.code}</code>
                  </pre>
                  <div className="text-[11px] text-slate-300 space-y-1">
                    <div>
                      <strong className="text-cyan-300">{breakdownLabels.whatLabel}:</strong>{' '}
                      {isEnglish ? ch.whatItDoesEn ?? ch.whatItDoes : ch.whatItDoes}
                    </div>
                    <div>
                      <strong className="text-amber-300">{breakdownLabels.whyLabel}:</strong>{' '}
                      {isEnglish ? ch.whyUseItEn ?? ch.whyUseIt : ch.whyUseIt}
                    </div>
                    <div className="text-rose-300">
                      <strong>{t.study.avoidLabel}:</strong>{' '}
                      {isEnglish ? ch.mistakeToAvoidEn ?? ch.mistakeToAvoid : ch.mistakeToAvoid}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      {/* Pagination Controls (Top) */}
      {trackFilter !== 'zero' && !viewAll && totalPages > 1 && (
        <div className="game-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
          <button
            disabled={safePageIdx === 0}
            onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
            className="game-btn game-btn-ghost px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span className="text-xs font-mono text-slate-400 mr-1">
              Topic {safePageIdx + 1} / {totalPages}
            </span>
            {filteredQuests.slice(0, 12).map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setPageIdx(idx)}
                className={`w-7 h-7 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                  idx === safePageIdx
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            disabled={safePageIdx >= totalPages - 1}
            onClick={() => setPageIdx((i) => Math.min(totalPages - 1, i + 1))}
            className="game-btn game-btn-primary px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1 disabled:opacity-40 cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Topic Study Cards */}
      <div className="space-y-5">
        {visibleQuests.map((quest) => {
          const track = ALL_TRACKS.find((t) => t.id === quest.trackId);
          const breakdown = explainQuestConcepts(
            quest.challenge.solutionCode,
            quest.challenge.prompt,
            uiLanguage
          );
          const voiceScript = `${quest.title}. ${quest.subtitle}. ${quest.concepts
            .map((c) => `${c.heading}. ${c.explanation}`)
            .join('. ')}`;

          return (
            <article key={quest.id} className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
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
                <div className="flex items-center gap-2 shrink-0">
                  {showListenBtn && (
                    <button
                      onClick={() => handleSpeak(quest.id, voiceScript)}
                      className={`px-3 py-2 rounded-xl border text-xs font-display font-bold flex items-center gap-1.5 cursor-pointer transition ${
                        speakingId === quest.id
                          ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                          : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                      }`}
                    >
                      {speakingId === quest.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      {speakingId === quest.id ? t.study.stop : t.study.listen}
                    </button>
                  )}
                  <button
                    onClick={() => onOpenArena(quest)}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-violet-400 text-xs font-display font-bold text-violet-300 hover:text-white flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    {t.study.practiceBtn}
                  </button>
                </div>
              </div>

              {/* Concepts */}
              <div className="space-y-3">
                {quest.concepts.map((c, idx) => {
                  const copyId = `${quest.id}-c-${idx}`;
                  return (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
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
                        <pre className="bg-[#060911] border border-slate-800 rounded-xl p-3.5 pr-20 text-xs sm:text-sm text-cyan-200 overflow-x-auto leading-relaxed">
                          <code>{c.code}</code>
                        </pre>
                      </div>
                      {c.proTip && (
                        <div className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                          <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                          <span><strong className="text-amber-300">Pro Tip: </strong>{c.proTip}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* What & Why Breakdown */}
              <div className="p-4 rounded-2xl bg-cyan-500/8 border border-cyan-500/30 space-y-2">
                <div className="text-xs font-display font-bold text-cyan-300">{breakdownLabels.title}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {breakdown.map((b, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1">
                      <div className="text-xs font-mono font-bold text-emerald-300">{b.term}</div>
                      <div className="text-xs text-slate-200"><strong className="text-cyan-300">{breakdownLabels.whatLabel}: </strong>{b.what}</div>
                      <div className="text-xs text-slate-300"><strong className="text-amber-300">{breakdownLabels.whyLabel}: </strong>{b.why}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Complete Example */}
              <div className="p-4 rounded-2xl bg-emerald-500/8 border border-emerald-500/35 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-display font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {t.study.bestExample} — {quest.challenge.title}
                  </div>
                  <button
                    onClick={() => handleCopy(`${quest.id}-sol`, quest.challenge.solutionCode)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-emerald-500/40 text-[11px] text-emerald-300 hover:bg-emerald-500/15 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    {copiedKey === `${quest.id}-sol` ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <pre className="bg-[#060911] border border-emerald-500/25 rounded-xl p-3.5 text-xs sm:text-sm text-emerald-200 overflow-x-auto leading-relaxed">
                  <code>{quest.challenge.solutionCode}</code>
                </pre>
              </div>

              {/* Solved Q&A */}
              {quest.quickCheck.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-display font-bold text-violet-300 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" />
                    {t.study.solvedQa}
                  </div>
                  {quest.quickCheck.map((qa, qaIdx) => (
                    <div key={qaIdx} className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
                      <div className="text-sm font-semibold text-white">Q: {qa.question}</div>
                      <div className="text-xs text-emerald-300"><strong>Ans: </strong>{qa.options[qa.correctIndex]}</div>
                      <div className="text-xs text-slate-400">💡 {qa.explanation}</div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
