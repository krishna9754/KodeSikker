import React from 'react';
import { CheckCircle2, Globe2, Lock, Play, Sparkles, Swords, Trophy, AlertTriangle } from 'lucide-react';
import { QUESTS, TRACKS } from '../data/curriculum';
import { EXTRA_QUESTS, EXTRA_TRACKS, LANGUAGES } from '../data/languages';
import { computeBadges, getLevelInfo } from '../lib/firebaseSync';
import type { ArenaStage, LanguageId, Quest, UserProgress } from '../types';

const ALL_TRACKS = [...TRACKS, ...EXTRA_TRACKS];
const ALL_QUESTS = [...QUESTS, ...EXTRA_QUESTS];

interface QuestMapViewProps {
  progress: UserProgress;
  onSelectLanguage: (langId: LanguageId) => void;
  onStartQuest: (quest: Quest, stage?: ArenaStage) => void;
  onGoToExams: () => void;
  onGoToProjects: () => void;
  onGoToBugHunt: () => void;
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
}) => {
  const currentLang = LANGUAGES.find((l) => l.id === progress.selectedLanguage) ?? LANGUAGES[0];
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
    ? LANGUAGES.find((l) => l.trackIds.includes(resumeQuest.trackId))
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
              Har Coding Language ko{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-400">
                Game Ki Tarah
              </span>{' '}
              Seekho!
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Kotlin, Jetpack Compose, Python, JavaScript, TypeScript, Java, C, C++, Go, Rust, Swift, Flutter & SQL — apni pasand ki language chuno, coding arena me galtiyon par live Hinglish hints paao, pro exams do aur XP kamao!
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
                onClick={onGoToBugHunt}
                className="game-btn game-btn-amber px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
              >
                <Swords className="w-4 h-4" />
                Bug Hunt Arena
              </button>
              <button
                onClick={onGoToProjects}
                className="game-btn game-btn-ghost px-4 py-2.5 rounded-xl text-sm cursor-pointer"
              >
                App Projects
              </button>
            </div>
          </div>

          {/* Mini Stat Cards */}
          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-72">
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">All Quests Done</div>
              <div className="text-2xl font-display font-bold text-emerald-400 mt-0.5">
                {doneCount}/{totalQuests}
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${Math.max(3, overallPct)}%` }} />
              </div>
            </div>
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">Exams Passed</div>
              <div className="text-2xl font-display font-bold text-amber-300 mt-0.5">
                {progress.examHistory.filter((e) => e.passed).length}
              </div>
              <button onClick={onGoToExams} className="text-[11px] text-cyan-400 hover:underline mt-1 cursor-pointer">
                Take pro test →
              </button>
            </div>
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">Bugs Caught</div>
              <div className="text-2xl font-display font-bold text-rose-400 mt-0.5">
                {progress.solvedBugs.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Best: {progress.bugHighScore} pts</div>
            </div>
            <div className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4">
              <div className="text-xs text-slate-400">Badges Earned</div>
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
              <span>▶ Continue Where You Left Off</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-900/90 border border-emerald-500/40 text-cyan-300">
                {stageLabel[resumeStage]}
              </span>
              {hasResumeDraft && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300">
                  Draft Saved
                </span>
              )}
            </div>
            <div className="font-display font-bold text-lg sm:text-xl text-white">
              {resumeLang?.icon} {resumeQuest.title}
            </div>
            <div className="text-xs text-slate-300">
              {resumeLang?.name} • {resumeQuest.level} • Wahin se start hoga jahan tumne back kiya tha!
            </div>
          </div>
          <button
            onClick={() => onStartQuest(resumeQuest, resumeStage)}
            className="game-btn game-btn-mint px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            Resume Now
          </button>
        </section>
      )}

      {/* 12-Language World Selector Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
            <Globe2 className="w-6 h-6 text-cyan-400" />
            Choose Your Language World ({LANGUAGES.length})
          </h2>
          <span className="text-xs text-slate-400">
            Active: <strong className="text-emerald-300">{currentLang.icon} {currentLang.name}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {LANGUAGES.map((lang) => {
            const active = lang.id === currentLang.id;
            const langQuests = ALL_QUESTS.filter((q) => lang.trackIds.includes(q.trackId));
            const langDone = langQuests.filter((q) => progress.completedQuests.includes(q.id)).length;
            return (
              <button
                key={lang.id}
                onClick={() => onSelectLanguage(lang.id)}
                className={`text-left p-3.5 rounded-2xl border-2 transition cursor-pointer relative overflow-hidden ${
                  active
                    ? 'bg-slate-900/95 shadow-lg scale-[1.02]'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-600'
                }`}
                style={active ? { borderColor: lang.hex, boxShadow: `0 0 22px ${lang.hex}35` } : undefined}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{lang.icon}</span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {langDone}/{langQuests.length}
                  </span>
                </div>
                <div className="font-display font-bold text-sm text-white mt-2 truncate">{lang.shortName}</div>
                <div className="text-[10px] text-slate-400 truncate">{lang.badge}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Language Tracks */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
            {currentLang.icon} {currentLang.name} Quest Map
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

                {/* Quest Nodes */}
                <div className={`grid grid-cols-1 ${visibleTracks.length === 1 ? 'md:grid-cols-2' : ''} gap-2.5`}>
                  {trackQuests.map((quest, idx) => {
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
              Achievement Badges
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
            Recent Mistakes Log
          </h3>
          {progress.mistakeLog.length === 0 ? (
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-dashed border-slate-700 text-center space-y-2">
              <div className="text-3xl">🛡️</div>
              <div className="text-sm font-semibold text-slate-200">Clean Record!</div>
              <p className="text-xs text-slate-400">
                Jab bhi Code Arena me galti hogi, hum yahan save karenge taaki tum revision karke strong ban sako.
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
