import React, { useState } from 'react';
import { CheckCircle2, Lock, Play, Sparkles, Swords, Trophy, AlertTriangle, Tv2, ChevronDown, ChevronUp } from 'lucide-react';
import { ALL_LANGUAGES, ALL_QUESTS, ALL_TRACKS } from '../data/catalog';
import { computeBadges, getLevelInfo } from '../lib/firebaseSync';
import { getStrings } from '../lib/i18n';
import type { ArenaStage, LanguageId, Quest, UserProgress } from '../types';

interface QuestMapViewProps {
  progress: UserProgress;
  onSelectLanguage: (langId: LanguageId) => void;
  onStartQuest: (quest: Quest, stage?: ArenaStage) => void;
  onGoToExams: () => void;
  onGoToProjects: () => void;
  onGoToBugHunt: () => void;
  onGoToVideos: () => void;
}

const LEVEL_STYLES: Record<string, string> = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  Intermediate: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
  Advanced: 'bg-violet-500/15 text-violet-300 border-violet-500/35',
  Boss: 'bg-rose-500/20 text-rose-300 border-rose-500/50',
};

export const QuestMapView: React.FC<QuestMapViewProps> = ({
  progress,
  onSelectLanguage,
  onStartQuest,
  onGoToExams,
  onGoToProjects,
  onGoToBugHunt,
  onGoToVideos,
}) => {
  const currentLang = ALL_LANGUAGES.find((l) => l.id === progress.selectedLanguage) ?? ALL_LANGUAGES[0];
  const t = getStrings(progress.uiLanguage);
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>({});
  const visibleTracks = ALL_TRACKS.filter((t) => currentLang.trackIds.includes(t.id));
  const visibleQuests = ALL_QUESTS.filter((q) => currentLang.trackIds.includes(q.trackId));

  const totalQuests = ALL_QUESTS.length;
  const doneCount = progress.completedQuests.length;
  const overallPct = Math.round((doneCount / totalQuests) * 100);
  const lvl = getLevelInfo(progress.xp);
  const badges = computeBadges(progress);
  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  const nextQuest =
    visibleQuests.find((q) => !progress.completedQuests.includes(q.id)) ?? visibleQuests[0] ?? ALL_QUESTS[0];

  const resumeQuest = progress.lastQuestId
    ? ALL_QUESTS.find((q) => q.id === progress.lastQuestId)
    : undefined;
  const resumeLang = resumeQuest
    ? ALL_LANGUAGES.find((l) => l.trackIds.includes(resumeQuest.trackId))
    : undefined;
  const resumeStage: ArenaStage = progress.lastQuestStage ?? 'learn';
  const stageLabel: Record<ArenaStage, string> = {
    learn: '1. Learn Concepts',
    code: '2. Code Battle',
    quiz: '3. Mini Quiz',
  };
  const hasResumeDraft = Boolean(
    resumeQuest &&
      progress.draftCodes?.[resumeQuest.id] &&
      progress.draftCodes[resumeQuest.id] !== resumeQuest.challenge.starterCode
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="game-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-44 h-44 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/40 text-violet-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Kode Sikker • {progress.playerName} • LVL {lvl.level} {lvl.title}
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold leading-tight text-white">
              {t.hero.titlePrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-400">
                {t.hero.titleHighlight}
              </span>{' '}
              {t.hero.titleSuffix}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onStartQuest(nextQuest)}
                className="game-btn game-btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                Play {currentLang.shortName}: {nextQuest.title}
              </button>
              <button
                onClick={onGoToVideos}
                className="game-btn game-btn-cyan px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
              >
                <Tv2 className="w-4 h-4" />
                {t.hero.videoBtn}
              </button>
              <button
                onClick={onGoToBugHunt}
                className="game-btn game-btn-amber px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
              >
                <Swords className="w-4 h-4" />
                {t.hero.bugHuntBtn}
              </button>
              <button
                onClick={onGoToProjects}
                className="game-btn game-btn-ghost px-4 py-2.5 rounded-xl text-sm cursor-pointer"
              >
                {t.hero.projectsBtn}
              </button>
            </div>
          </div>

          {/* Mini Stat Cards */}
          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-72">
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">{t.stats.questsDone}</div>
              <div className="text-2xl font-display font-bold text-emerald-400 mt-0.5">
                {doneCount}/{totalQuests}
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${Math.max(3, overallPct)}%` }} />
              </div>
            </div>
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">{t.stats.examsPassed}</div>
              <div className="text-2xl font-display font-bold text-amber-300 mt-0.5">
                {progress.examHistory.filter((e) => e.passed).length}
              </div>
              <button onClick={onGoToExams} className="text-[11px] text-cyan-400 hover:underline mt-1 cursor-pointer">
                {t.stats.takeTest}
              </button>
            </div>
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">{t.stats.bugsCaught}</div>
              <div className="text-2xl font-display font-bold text-rose-400 mt-0.5">
                {progress.solvedBugs.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Best: {progress.bugHighScore} pts</div>
            </div>
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">{t.stats.badgesEarned}</div>
              <div className="text-2xl font-display font-bold text-violet-400 mt-0.5">
                {unlockedBadges}/{badges.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">{progress.completedProjectSteps.length} proj steps</div>
            </div>
          </div>
        </div>
      </section>

      {/* Exact Resume / Continue Learning Banner */}
      {resumeQuest && (
        <section className="game-card rounded-3xl p-5 border-2 border-emerald-400/50 bg-gradient-to-r from-emerald-500/12 via-cyan-500/10 to-violet-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              <span>{t.resume.badge}</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-900/90 border border-emerald-500/40 text-cyan-300">
                {stageLabel[resumeStage]}
              </span>
              {hasResumeDraft && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300">
                  {t.resume.draftSaved}
                </span>
              )}
            </div>
            <div className="font-display font-bold text-lg sm:text-xl text-white">
              {resumeLang?.icon} {resumeQuest.title}
            </div>
            <div className="text-xs text-slate-300">
              {resumeLang?.name} • {resumeQuest.level} • {t.resume.hint}
            </div>
          </div>
          <button
            onClick={() => onStartQuest(resumeQuest, resumeStage)}
            className="game-btn game-btn-mint px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            {t.resume.button}
          </button>
        </section>
      )}

      {/* Clean Compact Language Dropdown Bar (replaces bulky grid) */}
      <section className="game-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border shrink-0"
            style={{ backgroundColor: `${currentLang.hex}20`, borderColor: `${currentLang.hex}55` }}
          >
            {currentLang.icon}
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              {t.map.selectedWorld} ({ALL_LANGUAGES.length})
            </div>
            <div className="font-display font-bold text-base text-white truncate">
              {currentLang.name} <span className="text-slate-400 font-normal text-xs">— {currentLang.tagline}</span>
            </div>
          </div>
        </div>
        <select
          value={currentLang.id}
          onChange={(e) => onSelectLanguage(e.target.value as LanguageId)}
          aria-label="Select programming language or framework"
          className="bg-[#060911] border-2 border-cyan-500/50 focus:border-cyan-400 focus:outline-none rounded-xl px-4 py-2.5 text-sm font-display font-bold text-white cursor-pointer min-w-[230px]"
        >
          {(['Mobile', 'Frontend', 'Backend', 'CS & Core', 'Data & Cloud'] as const).map((cat) => (
            <optgroup key={cat} label={cat}>
              {ALL_LANGUAGES.filter((l) => l.category === cat).map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.icon} {lang.name} ({lang.badge})
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </section>

      {/* Active Language Tracks */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
            {currentLang.icon} {currentLang.name} {t.map.questMapSuffix}
          </h2>
          <span className="text-xs text-slate-400 font-mono">Beginner → Intermediate → Advanced → Boss</span>
        </div>

        <div className={`grid grid-cols-1 ${visibleTracks.length > 1 ? 'lg:grid-cols-2' : ''} gap-5`}>
          {visibleTracks.map((track) => {
            const trackQuests = ALL_QUESTS.filter((q) => q.trackId === track.id).sort((a, b) => a.order - b.order);
            const trackDone = trackQuests.filter((q) => progress.completedQuests.includes(q.id)).length;
            const trackPct = Math.round((trackDone / trackQuests.length) * 100);

            return (
              <div key={track.id} className="game-card rounded-3xl p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border-2 shrink-0"
                      style={{
                        backgroundColor: `${track.hex}18`,
                        borderColor: `${track.hex}55`,
                      }}
                    >
                      {track.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">{track.name}</h3>
                      <p className="text-xs text-slate-400">{track.tagline}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display font-bold text-sm" style={{ color: track.hex }}>
                      {trackDone}/{trackQuests.length}
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">{trackPct}%</div>
                  </div>
                </div>

                <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${trackPct}%`, backgroundColor: track.hex }}
                  />
                </div>

                {/* Quest Nodes (Compact: 4 shown by default + View All button) */}
                <div className={`grid grid-cols-1 ${visibleTracks.length === 1 ? 'md:grid-cols-2' : ''} gap-2.5`}>
                  {(expandedTracks[track.id] ? trackQuests : trackQuests.slice(0, 4)).map((quest, idx) => {
                    const completed = progress.completedQuests.includes(quest.id);
                    const isBoss = quest.level === 'Boss';
                    return (
                      <button
                        key={quest.id}
                        onClick={() => onStartQuest(quest)}
                        className={`w-full text-left p-3.5 rounded-2xl border-2 transition flex items-center justify-between gap-3 cursor-pointer group ${
                          completed
                            ? 'bg-emerald-500/8 border-emerald-500/35 hover:border-emerald-400'
                            : isBoss
                            ? 'bg-rose-500/8 border-rose-500/35 hover:border-rose-400'
                            : 'bg-slate-900/70 border-slate-800 hover:border-violet-500/60'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                              completed
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : isBoss
                                ? 'bg-rose-500/20 text-rose-300'
                                : 'bg-slate-800 text-slate-300 group-hover:bg-violet-500/20 group-hover:text-violet-300'
                            }`}
                          >
                            {completed ? <CheckCircle2 className="w-5 h-5" /> : isBoss ? '👑' : idx + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-sm text-white truncate">{quest.title}</span>
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${LEVEL_STYLES[quest.level]}`}>
                                {quest.level}
                              </span>
                            </div>
                            <div className="text-xs text-slate-400 truncate mt-0.5">{quest.subtitle}</div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs font-display font-bold text-amber-300">+{quest.xp} XP</div>
                          <div className="text-[10px] text-slate-500">{quest.durationMin} min</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {trackQuests.length > 4 && (
                  <button
                    onClick={() =>
                      setExpandedTracks((prev) => ({ ...prev, [track.id]: !prev[track.id] }))
                    }
                    className="w-full py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-violet-400 text-xs font-display font-bold text-violet-300 hover:text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    {expandedTracks[track.id] ? (
                      <>
                        Show Less <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        View All {trackQuests.length} Quests ({trackQuests.length - 4} more) <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Row: Badges + Mistake Review Radar */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 game-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              {t.map.badgesTitle}
            </h3>
            <span className="text-xs text-slate-400">
              {unlockedBadges} / {badges.length} Unlocked
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-3.5 rounded-2xl border-2 transition ${
                  badge.unlocked
                    ? 'bg-amber-500/10 border-amber-500/40'
                    : 'bg-slate-900/50 border-slate-800/80 opacity-55'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{badge.icon}</span>
                  {!badge.unlocked && <Lock className="w-3.5 h-3.5 text-slate-500" />}
                </div>
                <div className="font-display font-bold text-sm text-white mt-2">{badge.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{badge.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mistake Tracker */}
        <div className="game-card rounded-3xl p-6 space-y-4">
          <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            {t.map.mistakesTitle}
          </h3>
          {progress.mistakeLog.length === 0 ? (
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-dashed border-slate-700 text-center space-y-2">
              <div className="text-3xl">🛡️</div>
              <div className="text-sm font-semibold text-slate-200">{t.map.cleanRecord}</div>
              <p className="text-xs text-slate-400">
                {t.map.cleanRecordSub}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {progress.mistakeLog.slice(0, 6).map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-rose-500/8 border border-rose-500/30 space-y-1">
                  <div className="text-xs font-bold text-rose-300">{m.errorTitle}</div>
                  <div className="text-[11px] text-slate-300 leading-snug">{m.errorHint}</div>
                  <div className="text-[10px] text-slate-500">{m.questTitle}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
