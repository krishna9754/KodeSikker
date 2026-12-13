import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Tv2,
  XCircle,
} from 'lucide-react';
import type { ArenaStage, Quest, UiLanguage, VideoLanguage } from '../types';
import { ALL_LANGUAGES, ALL_QUESTS, ALL_TRACKS } from '../data/catalog';
import { validateKotlinChallenge, type ValidationResult } from '../lib/codeValidator';
import { sfx } from '../lib/sound';
import { getStrings } from '../lib/i18n';
import { explainQuestConcepts, getBreakdownLabels } from '../lib/conceptExplainer';
import { VideoTutorView } from './VideoTutorView';

interface QuestArenaViewProps {
  quest: Quest;
  initialStage?: ArenaStage;
  savedDraft?: string;
  isCompleted: boolean;
  soundEnabled: boolean;
  uiLanguage?: UiLanguage;
  videoLanguage: VideoLanguage;
  onChangeVideoLanguage: (lang: VideoLanguage) => void;
  onBack: () => void;
  onSelectQuest: (quest: Quest, stage?: ArenaStage) => void;
  onStageChange: (questId: string, stage: ArenaStage) => void;
  onDraftChange: (questId: string, code: string) => void;
  onCompleteQuest: (quest: Quest) => void;
  onRecordMistake: (questTitle: string, errorTitle: string, errorHint: string) => void;
}

export const QuestArenaView: React.FC<QuestArenaViewProps> = ({
  quest,
  initialStage = 'learn',
  savedDraft,
  isCompleted,
  soundEnabled,
  uiLanguage,
  videoLanguage,
  onChangeVideoLanguage,
  onBack,
  onSelectQuest,
  onStageChange,
  onDraftChange,
  onCompleteQuest,
  onRecordMistake,
}) => {
  const [stage, setStage] = useState<ArenaStage>(initialStage);
  const [code, setCode] = useState(savedDraft ?? quest.challenge.starterCode);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(true);
  const [showVideoHelp, setShowVideoHelp] = useState(false);
  const [shake, setShake] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setStage(initialStage);
    setCode(savedDraft ?? quest.challenge.starterCode);
    setResult(null);
    setShowHints(false);
    setShowSolution(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quest.id]);

  const changeStage = (nextStage: ArenaStage) => {
    setStage(nextStage);
    onStageChange(quest.id, nextStage);
  };

  const track = ALL_TRACKS.find((t) => t.id === quest.trackId);
  const langMeta = ALL_LANGUAGES.find((l) => l.trackIds.includes(quest.trackId)) ?? ALL_LANGUAGES[0];
  const t = getStrings(uiLanguage);
  const breakdownLabels = getBreakdownLabels(uiLanguage);
  const breakdownItems = explainQuestConcepts(
    quest.challenge.solutionCode,
    quest.challenge.prompt,
    uiLanguage
  );
  const currentIdx = ALL_QUESTS.findIndex((q) => q.id === quest.id);
  const nextQuest = ALL_QUESTS.slice(currentIdx + 1).find((q) => langMeta.trackIds.includes(q.trackId));

  const handleRunCode = () => {
    const res = validateKotlinChallenge(code, quest.challenge);
    setResult(res);

    if (res.passed) {
      sfx.correct(soundEnabled);
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
      });
      if (!isCompleted) {
        onCompleteQuest(quest);
      }
    } else {
      sfx.wrong(soundEnabled);
      setShake(true);
      setTimeout(() => setShake(false), 380);
      if (res.issues[0]) {
        onRecordMistake(quest.title, res.issues[0].title, res.issues[0].hint);
      }
    }
  };

  const handleQuizCheck = () => {
    const allCorrect = quest.quickCheck.every((q, idx) => quizAnswers[idx] === q.correctIndex);
    setQuizSubmitted(true);
    if (allCorrect) {
      sfx.correct(soundEnabled);
    } else {
      sfx.wrong(soundEnabled);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="game-btn game-btn-ghost px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.arena.backToMap}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowVideoHelp((v) => !v)}
            className="px-3 py-1.5 rounded-full text-xs font-display font-bold bg-rose-500/20 border border-rose-400/60 text-rose-200 hover:bg-rose-500/30 flex items-center gap-1.5 cursor-pointer transition"
          >
            <Tv2 className="w-3.5 h-3.5" />
            {showVideoHelp ? t.arena.hideVideo : t.arena.watchVideo}
          </button>
          <span
            className="px-3 py-1 rounded-full text-xs font-bold border"
            style={{
              backgroundColor: `${track?.hex || '#7f52ff'}20`,
              borderColor: `${track?.hex || '#7f52ff'}60`,
              color: track?.hex || '#a78bfa',
            }}
          >
            {track?.icon} {track?.name}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-display font-bold bg-amber-500/15 border border-amber-500/40 text-amber-300">
            +{quest.xp} XP
          </span>
          {isCompleted && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Cleared
            </span>
          )}
        </div>
      </div>

      {/* Inline Video Help Drawer */}
      {showVideoHelp && (
        <VideoTutorView
          selectedLanguage={langMeta.id}
          initialTopic={`${langMeta.shortName} ${quest.title}`}
          uiLanguage={uiLanguage}
          videoLanguage={videoLanguage}
          onChangeVideoLanguage={onChangeVideoLanguage}
          onClose={() => setShowVideoHelp(false)}
          compact
        />
      )}

      {/* Quest Title Banner */}
      <div className="game-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-violet-300 mb-1">
              {quest.level} Quest • ~{quest.durationMin} min
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">{quest.title}</h1>
            <p className="text-sm text-slate-300 mt-1.5 max-w-3xl">{quest.story}</p>
          </div>
          {nextQuest && (
            <button
              onClick={() => onSelectQuest(nextQuest)}
              className="game-btn game-btn-ghost px-4 py-2 rounded-xl text-xs shrink-0 cursor-pointer"
            >
              Next Quest →
            </button>
          )}
        </div>

        {/* Stage Switcher */}
        <div className="mt-5 grid grid-cols-3 gap-2 max-w-xl">
          {[
            { id: 'learn' as ArenaStage, label: t.arena.stageLearn, icon: <BookOpen className="w-4 h-4" /> },
            { id: 'code' as ArenaStage, label: t.arena.stageCode, icon: <Code2 className="w-4 h-4" /> },
            { id: 'quiz' as ArenaStage, label: t.arena.stageQuiz, icon: <HelpCircle className="w-4 h-4" /> },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => changeStage(s.id)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-display font-bold text-xs sm:text-sm border-2 transition cursor-pointer ${
                stage === s.id
                  ? 'bg-violet-600 border-violet-400 text-white shadow-lg shadow-violet-600/25'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {s.icon}
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* STAGE 1: LEARN CONCEPTS */}
      {stage === 'learn' && (
        <div className="space-y-4">
          {quest.concepts.map((c, idx) => (
            <div key={idx} className="game-card rounded-3xl p-5 sm:p-6 space-y-3">
              <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-violet-500/20 text-violet-300 text-sm flex items-center justify-center">
                  {idx + 1}
                </span>
                {c.heading}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{c.explanation}</p>
              <pre className="bg-[#070a12] border border-slate-800 rounded-2xl p-4 overflow-x-auto text-xs sm:text-sm text-cyan-200 leading-relaxed">
                <code>{c.code}</code>
              </pre>
              {c.proTip && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/35 text-xs text-amber-200">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  <span>
                    <strong className="text-amber-300">Pro Interview Tip: </strong>
                    {c.proTip}
                  </span>
                </div>
              )}
            </div>
          ))}

          <div className="flex justify-end">
            <button
              onClick={() => changeStage('code')}
              className="game-btn game-btn-mint px-6 py-3 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
            >
              {t.arena.startCodeBattle}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: INTERACTIVE CODE BATTLE */}
      {stage === 'code' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Mission Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="game-card rounded-3xl p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {quest.challenge.title}
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{quest.challenge.prompt}</p>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => setShowBreakdown((v) => !v)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-cyan-500/25"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {showBreakdown ? breakdownLabels.hideBtn : breakdownLabels.showBtn}
                </button>
                <button
                  onClick={() => setShowHints((v) => !v)}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/25"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHints ? t.arena.hideHints : t.arena.showHints}
                </button>
                <button
                  onClick={() => setShowSolution((v) => !v)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold cursor-pointer hover:bg-slate-700"
                >
                  {showSolution ? 'Hide Solution' : 'Peek Solution'}
                </button>
                <button
                  onClick={() => {
                    setCode(quest.challenge.starterCode);
                    onDraftChange(quest.id, quest.challenge.starterCode);
                    setResult(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-xs font-semibold flex items-center gap-1 cursor-pointer hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>

              {showHints && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
                  <div className="text-xs font-bold text-amber-300">Hints:</div>
                  <ul className="list-disc list-inside text-xs text-amber-100/90 space-y-1">
                    {quest.challenge.hints.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              {showBreakdown && (
                <div className="p-3.5 rounded-2xl bg-cyan-500/8 border border-cyan-500/35 space-y-2.5">
                  <div className="text-xs font-display font-bold text-cyan-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    {breakdownLabels.title}
                  </div>
                  <div className="space-y-2">
                    {breakdownItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1"
                      >
                        <div className="text-xs font-mono font-bold text-emerald-300">
                          {item.term}
                        </div>
                        <div className="text-[11px] text-slate-200 leading-snug">
                          <span className="font-semibold text-cyan-300">{breakdownLabels.whatLabel}: </span>
                          {item.what}
                        </div>
                        <div className="text-[11px] text-slate-300 leading-snug">
                          <span className="font-semibold text-amber-300">{breakdownLabels.whyLabel}: </span>
                          {item.why}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {showSolution && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300">Reference Solution:</span>
                    <button
                      onClick={() => {
                        setCode(quest.challenge.solutionCode);
                        onDraftChange(quest.id, quest.challenge.solutionCode);
                      }}
                      className="text-[11px] text-emerald-400 hover:underline cursor-pointer"
                    >
                      Paste into Editor
                    </button>
                  </div>
                  <pre className="bg-[#060910] border border-slate-800 rounded-xl p-3 text-xs text-emerald-300 overflow-x-auto">
                    <code>{quest.challenge.solutionCode}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Mistake Feedback / Compiler Diagnosis */}
            {result && (
              <div
                className={`rounded-3xl p-5 border-2 space-y-3 ${
                  result.passed
                    ? 'bg-emerald-500/12 border-emerald-400/60'
                    : 'bg-rose-500/12 border-rose-500/60'
                } ${shake ? 'animate-shake' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-display font-bold text-base">
                    {result.passed ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        <span className="text-emerald-300">All Checks Passed!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-rose-400" />
                        <span className="text-rose-300">Mistake Detected!</span>
                      </>
                    )}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    {result.scorePercent}% Match
                  </span>
                </div>

                {result.passed ? (
                  <div className="space-y-3">
                    <p className="text-sm text-emerald-100">{quest.challenge.successMessage}</p>
                    <button
                      onClick={() => changeStage('quiz')}
                      className="game-btn game-btn-cyan px-4 py-2 rounded-xl text-xs cursor-pointer"
                    >
                      Proceed to Mini Quiz →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {result.issues.map((issue, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-rose-500/30">
                        <div className="text-xs font-bold text-rose-300">❌ {issue.title}</div>
                        <div className="text-xs text-slate-300 mt-1 leading-relaxed">{issue.hint}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Code Editor Panel */}
          <div className="lg:col-span-3 game-card rounded-3xl p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-mono text-slate-400">Solution.{langMeta.fileExt}</span>
              </div>
              <span className="text-[11px] font-mono text-violet-300">{langMeta.shortName} Smart Validator</span>
            </div>

            <textarea
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                onDraftChange(quest.id, e.target.value);
              }}
              spellCheck={false}
              className="code-editor w-full min-h-[280px] flex-1 bg-[#060911] border border-slate-800 focus:border-violet-500 focus:outline-none rounded-2xl p-4 text-sm text-emerald-200 leading-relaxed resize-y"
              placeholder={`// Yahan apna ${langMeta.shortName} code likho...`}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs text-slate-400">
                Smart checker bracket errors, anti-patterns & exact Hinglish hints batayega!
              </div>
              <button
                onClick={handleRunCode}
                className="game-btn game-btn-primary px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                {t.arena.checkRun}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: MINI CHECKPOINT QUIZ */}
      {stage === 'quiz' && (
        <div className="space-y-4">
          {quest.quickCheck.map((q, qIdx) => {
            const picked = quizAnswers[qIdx];
            const isCorrect = picked === q.correctIndex;
            return (
              <div key={qIdx} className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
                <h3 className="font-semibold text-base text-white">
                  Q{qIdx + 1}. {q.question}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    let cls = 'bg-slate-900/70 border-slate-800 text-slate-200 hover:border-violet-500/60';
                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) cls = 'bg-emerald-500/15 border-emerald-400 text-emerald-200';
                      else if (selected) cls = 'bg-rose-500/15 border-rose-400 text-rose-200';
                    } else if (selected) {
                      cls = 'bg-violet-600/25 border-violet-400 text-white';
                    }
                    return (
                      <button
                        key={optIdx}
                        disabled={quizSubmitted}
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                        className={`text-left p-3.5 rounded-xl border-2 text-sm transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <div
                    className={`p-3.5 rounded-xl text-xs leading-relaxed border ${
                      isCorrect
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    <strong>{isCorrect ? '✅ Sahi jawab! ' : '💡 Explanation: '}</strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3">
            {!quizSubmitted ? (
              <button
                onClick={handleQuizCheck}
                disabled={Object.keys(quizAnswers).length < quest.quickCheck.length}
                className="game-btn game-btn-mint px-6 py-2.5 rounded-xl text-sm disabled:opacity-45 cursor-pointer"
              >
                Verify Answers
              </button>
            ) : (
              <div className="flex items-center gap-3">
                {nextQuest ? (
                  <button
                    onClick={() => onSelectQuest(nextQuest)}
                    className="game-btn game-btn-primary px-6 py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    Next Quest: {nextQuest.title} →
                  </button>
                ) : (
                  <button
                    onClick={onBack}
                    className="game-btn game-btn-amber px-6 py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    Back to World Map 🏆
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
