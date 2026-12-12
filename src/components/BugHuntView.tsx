import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Bug, CheckCircle2, Flame, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { BUG_CHALLENGES } from '../data/bugHunt';
import type { BugChallenge, UserProgress } from '../types';
import { sfx } from '../lib/sound';

interface BugHuntViewProps {
  progress: UserProgress;
  onBugSolved: (bug: BugChallenge, comboScore: number) => void;
  onWrongPick: () => void;
}

export const BugHuntView: React.FC<BugHuntViewProps> = ({
  progress,
  onBugSolved,
  onWrongPick,
}) => {
  const [index, setIndex] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [combo, setCombo] = useState(0);
  const [sessionScore, setSessionScore] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const bug = BUG_CHALLENGES[index];

  const handleLineClick = (lineIdx: number) => {
    if (status === 'correct') return;
    setSelectedLine(lineIdx);

    if (lineIdx === bug.bugLineIndex) {
      const nextCombo = combo + 1;
      const pts = bug.xp + (nextCombo - 1) * 15;
      setCombo(nextCombo);
      setSessionScore((s) => s + pts);
      setStatus('correct');
      sfx.correct(progress.soundEnabled);
      confetti({ particleCount: 55, spread: 55, origin: { y: 0.7 } });
      onBugSolved(bug, sessionScore + pts);
    } else {
      setCombo(0);
      setStatus('wrong');
      sfx.wrong(progress.soundEnabled);
      onWrongPick();
    }
  };

  const nextBug = () => {
    setIndex((i) => (i + 1) % BUG_CHALLENGES.length);
    setSelectedLine(null);
    setStatus('idle');
  };

  const resetRun = () => {
    setIndex(0);
    setSelectedLine(null);
    setCombo(0);
    setSessionScore(0);
    setStatus('idle');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Arcade HUD */}
      <section className="game-card rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[11px] font-bold uppercase tracking-wider">
            <Bug className="w-3.5 h-3.5" /> Arcade Mini-Game
          </div>
          <h1 className="text-3xl font-display font-bold text-white mt-1">Bug Hunter Arena</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Us exact code line par CLICK karo jisme crash, memory leak ya architecture bug chhupa hai!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-900/90 border border-slate-700 rounded-2xl px-4 py-2 text-center">
            <div className="text-[10px] text-slate-400 uppercase">Combo</div>
            <div className="font-display font-bold text-lg text-amber-300 flex items-center gap-1">
              <Flame className="w-4 h-4 fill-amber-400" />x{Math.max(1, combo)}
            </div>
          </div>
          <div className="bg-slate-900/90 border border-slate-700 rounded-2xl px-4 py-2 text-center">
            <div className="text-[10px] text-slate-400 uppercase">Score</div>
            <div className="font-display font-bold text-lg text-emerald-400">{sessionScore}</div>
          </div>
          <div className="bg-slate-900/90 border border-slate-700 rounded-2xl px-4 py-2 text-center">
            <div className="text-[10px] text-slate-400 uppercase">Best</div>
            <div className="font-display font-bold text-lg text-cyan-300">{progress.bugHighScore}</div>
          </div>
        </div>
      </section>

      {/* Bug Card */}
      <section className="game-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-400">
              Case {index + 1}/{BUG_CHALLENGES.length}
            </span>
            <span className="font-display font-bold text-xl text-white">{bug.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-violet-500/20 text-violet-300 border border-violet-500/40 text-xs font-bold uppercase">
              {bug.trackId}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${
                bug.difficulty === 'Easy'
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : bug.difficulty === 'Medium'
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
              }`}
            >
              {bug.difficulty}
            </span>
          </div>
        </div>

        {/* Clickable Code Lines */}
        <div className="bg-[#060911] border-2 border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-800/70">
          {bug.lines.map((line, i) => {
            const isSelected = selectedLine === i;
            const isBugLine = i === bug.bugLineIndex;
            let rowCls = 'hover:bg-violet-500/12 text-slate-200';
            if (status === 'correct' && isBugLine) {
              rowCls = 'bg-emerald-500/20 text-emerald-200';
            } else if (status === 'wrong' && isSelected) {
              rowCls = 'bg-rose-500/20 text-rose-200 animate-shake';
            }

            return (
              <button
                key={i}
                onClick={() => handleLineClick(i)}
                className={`w-full text-left px-4 py-3 font-mono text-xs sm:text-sm flex items-center gap-4 transition cursor-pointer ${rowCls}`}
              >
                <span className="text-slate-600 select-none w-5 text-right">{i + 1}</span>
                <code className="whitespace-pre-wrap break-all">{line}</code>
              </button>
            );
          })}
        </div>

        {/* Feedback Box */}
        {status === 'correct' && (
          <div className="p-4 rounded-2xl bg-emerald-500/12 border-2 border-emerald-400/60 space-y-2.5">
            <div className="flex items-center gap-2 font-display font-bold text-emerald-300">
              <CheckCircle2 className="w-5 h-5" />
              Bug Terminated! +{bug.xp} XP
            </div>
            <p className="text-sm text-emerald-100">{bug.bugReason}</p>
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-emerald-300 uppercase">Fixed Line:</div>
              <pre className="bg-[#060911] border border-emerald-500/30 rounded-xl p-3 text-xs text-emerald-300 overflow-x-auto">
                <code>{bug.fixLine}</code>
              </pre>
            </div>
            <button
              onClick={nextBug}
              className="game-btn game-btn-mint px-5 py-2 rounded-xl text-xs cursor-pointer"
            >
              Next Bug Case →
            </button>
          </div>
        )}

        {status === 'wrong' && (
          <div className="p-4 rounded-2xl bg-rose-500/12 border-2 border-rose-500/55 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-rose-200">
              <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>Line {(selectedLine ?? 0) + 1} safe lag rahi hai! Ek aur baar dhyan se code check karo.</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Solved: {progress.solvedBugs.length}/{BUG_CHALLENGES.length} unique bugs
          </div>
          <button
            onClick={resetRun}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restart Streak
          </button>
        </div>
      </section>
    </div>
  );
};
