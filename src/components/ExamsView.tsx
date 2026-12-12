import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, Clock, RotateCcw, ShieldAlert, XCircle, Zap } from 'lucide-react';
import { EXAM_DEFINITIONS, EXAM_QUESTIONS } from '../data/exams';
import type { ExamDefinition, ExamQuestion, ExamResult, UserProgress } from '../types';
import { sfx } from '../lib/sound';

interface ExamsViewProps {
  progress: UserProgress;
  onFinishExam: (result: ExamResult) => void;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ExamsView: React.FC<ExamsViewProps> = ({ progress, onFinishExam }) => {
  const [activeExam, setActiveExam] = useState<ExamDefinition | null>(null);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState<ExamResult | null>(null);

  const startExam = (exam: ExamDefinition) => {
    const pool =
      exam.filterTrack === 'all'
        ? [...EXAM_QUESTIONS]
        : EXAM_QUESTIONS.filter((q) => q.trackId === exam.filterTrack);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, exam.questionCount);
    setActiveExam(exam);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setAnswers({});
    setTimeLeft(exam.durationSec);
    setResult(null);
    sfx.click(progress.soundEnabled);
  };

  const submitExam = () => {
    if (!activeExam || questions.length === 0) return;
    let correct = 0;
    const weakSet = new Set<string>();
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct++;
      else weakSet.add(q.topic);
    });
    const percent = Math.round((correct / questions.length) * 100);
    const grade: ExamResult['grade'] =
      percent >= 90 ? 'S+' : percent >= 80 ? 'A' : percent >= 70 ? 'B' : percent >= 50 ? 'C' : 'D';
    const passed = percent >= activeExam.passPercent;
    const xpEarned = passed ? activeExam.xpReward : Math.round(activeExam.xpReward * 0.25);

    const res: ExamResult = {
      id: `exam-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.title,
      score: correct,
      total: questions.length,
      percent,
      grade,
      passed,
      timestamp: new Date().toLocaleString(),
      weakTopics: Array.from(weakSet),
      xpEarned,
    };

    setResult(res);
    onFinishExam(res);
    if (passed) {
      sfx.levelUp(progress.soundEnabled);
      confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 } });
    } else {
      sfx.wrong(progress.soundEnabled);
    }
  };

  useEffect(() => {
    if (!activeExam || result) return;
    if (timeLeft <= 0) {
      submitExam();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, result, timeLeft]);

  const bestByExam = useMemo(() => {
    const map: Record<string, ExamResult> = {};
    for (const r of progress.examHistory) {
      if (!map[r.examId] || r.percent > map[r.examId].percent) {
        map[r.examId] = r;
      }
    }
    return map;
  }, [progress.examHistory]);

  // RESULT REPORT CARD VIEW
  if (activeExam && result) {
    return (
      <div className="space-y-6">
        <div className="game-card rounded-3xl p-6 sm:p-8 text-center space-y-5 relative overflow-hidden">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border bg-slate-900/80 border-slate-700 text-slate-300">
            Official Assessment Report • {activeExam.title}
          </div>

          <div className="flex flex-col items-center gap-2">
            <div
              className={`w-24 h-24 rounded-3xl flex items-center justify-center font-display font-bold text-4xl border-4 ${
                result.passed
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-rose-500/20 border-rose-400 text-rose-300'
              }`}
            >
              {result.grade}
            </div>
            <h2 className="text-3xl font-display font-bold text-white">
              {result.passed ? '🎉 Exam Passed!' : 'Keep Grinding, Hero!'}
            </h2>
            <p className="text-slate-300 text-sm">
              Score: <strong className="text-white">{result.score}/{result.total}</strong> ({result.percent}%) • Earned{' '}
              <strong className="text-amber-300">+{result.xpEarned} XP</strong>
            </p>
          </div>

          {result.weakTopics.length > 0 && (
            <div className="max-w-xl mx-auto p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 text-left">
              <div className="text-xs font-bold text-amber-300 mb-1.5 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                Focus Topics (Revise these!)
              </div>
              <div className="flex flex-wrap gap-2">
                {result.weakTopics.map((topic) => (
                  <span key={topic} className="px-2.5 py-1 rounded-lg bg-slate-900 text-xs text-amber-200 border border-amber-500/30">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => startExam(activeExam)}
              className="game-btn game-btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Retake Test
            </button>
            <button
              onClick={() => {
                setActiveExam(null);
                setResult(null);
              }}
              className="game-btn game-btn-ghost px-5 py-2.5 rounded-xl text-sm cursor-pointer"
            >
              All Exams
            </button>
          </div>
        </div>

        {/* Full Answer Breakdown */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-xl text-white">Detailed Answer Review</h3>
          {questions.map((q, idx) => {
            const picked = answers[q.id];
            const ok = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`game-card rounded-2xl p-5 border-2 ${
                  ok ? 'border-emerald-500/40' : 'border-rose-500/45'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">
                      Q{idx + 1} • {q.topic} • {q.difficulty}
                    </div>
                    <div className="font-semibold text-white text-sm mt-1">{q.question}</div>
                  </div>
                  {ok ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </div>
                {q.code && (
                  <pre className="mt-3 bg-[#060911] border border-slate-800 rounded-xl p-3 text-xs text-cyan-200 overflow-x-auto">
                    <code>{q.code}</code>
                  </pre>
                )}
                <div className="mt-3 text-xs space-y-1">
                  <div className="text-slate-300">
                    Your Answer:{' '}
                    <strong className={ok ? 'text-emerald-300' : 'text-rose-300'}>
                      {picked !== undefined ? q.options[picked] : 'Not Answered'}
                    </strong>
                  </div>
                  {!ok && (
                    <div className="text-emerald-300">
                      Correct Answer: <strong>{q.options[q.correctIndex]}</strong>
                    </div>
                  )}
                  <div className="text-slate-400 pt-1">💡 {q.explanation}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ACTIVE EXAM RUNNER
  if (activeExam && questions[currentIdx]) {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="space-y-5 max-w-3xl mx-auto">
        <div className="game-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display font-bold text-white">{activeExam.title}</div>
            <div className="text-xs text-slate-400">
              Question {currentIdx + 1} of {questions.length} • Answered {answeredCount}/{questions.length}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold text-sm border ${
                timeLeft < 45
                  ? 'bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse'
                  : 'bg-slate-900 border-slate-700 text-cyan-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTime(timeLeft)}
            </div>
            <button
              onClick={() => setActiveExam(null)}
              className="text-xs text-slate-400 hover:text-rose-300 cursor-pointer"
            >
              Quit
            </button>
          </div>
        </div>

        {/* Question Card */}
        <div className="game-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-violet-500/20 text-violet-300 border border-violet-500/40">
              {q.topic}
            </span>
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-800 text-slate-300">
              {q.difficulty}
            </span>
          </div>

          <h2 className="text-xl font-semibold text-white leading-snug">{q.question}</h2>

          {q.code && (
            <pre className="bg-[#060911] border border-slate-800 rounded-2xl p-4 text-sm text-cyan-200 overflow-x-auto">
              <code>{q.code}</code>
            </pre>
          )}

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    sfx.click(progress.soundEnabled);
                    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                  }}
                  className={`w-full text-left p-4 rounded-2xl border-2 text-sm transition flex items-center gap-3 cursor-pointer ${
                    selected
                      ? 'bg-violet-600/25 border-violet-400 text-white'
                      : 'bg-slate-900/70 border-slate-800 text-slate-200 hover:border-slate-600'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-display font-bold text-xs shrink-0 ${
                      selected ? 'bg-violet-500 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="game-btn game-btn-ghost px-4 py-2 rounded-xl text-xs disabled:opacity-40 cursor-pointer"
            >
              ← Prev
            </button>

            <div className="flex gap-1.5">
              {questions.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIdx(i)}
                  className={`w-7 h-7 rounded-lg text-[11px] font-bold cursor-pointer ${
                    i === currentIdx
                      ? 'bg-violet-500 text-white'
                      : answers[item.id] !== undefined
                      ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {currentIdx < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="game-btn game-btn-cyan px-5 py-2 rounded-xl text-xs cursor-pointer"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={submitExam}
                className="game-btn game-btn-mint px-5 py-2 rounded-xl text-xs cursor-pointer"
              >
                Submit Exam 🏆
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // EXAM HUB LOBBY
  return (
    <div className="space-y-8">
      <section className="game-card rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-2">
            <Award className="w-7 h-7 text-amber-400" />
            Professional Certification Arena
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Timed exams do, instant Grade (`S+`, `A`, `B`, `C`), weak-topic diagnosis aur full explanation paao!
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs text-slate-400">Total Attempts</div>
          <div className="text-2xl font-display font-bold text-cyan-300">{progress.examHistory.length}</div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {EXAM_DEFINITIONS.map((exam) => {
          const best = bestByExam[exam.id];
          return (
            <div key={exam.id} className="game-card game-card-hover rounded-3xl p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold border"
                    style={{
                      backgroundColor: `${exam.color}1c`,
                      borderColor: `${exam.color}55`,
                      color: exam.color,
                    }}
                  >
                    {exam.badgeName}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-display font-bold text-amber-300">
                    <Zap className="w-3.5 h-3.5 fill-amber-400" />+{exam.xpReward} XP
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-white">{exam.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{exam.subtitle}</p>
                <div className="flex items-center gap-3 text-xs text-slate-300 font-mono">
                  <span>⏱ {Math.round(exam.durationSec / 60)} min</span>
                  <span>•</span>
                  <span>📝 {exam.questionCount} Qs</span>
                  <span>•</span>
                  <span>Pass {exam.passPercent}%</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {best && (
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                    <span className="text-slate-400">Best Score</span>
                    <span className={`font-display font-bold ${best.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {best.percent}% ({best.grade})
                    </span>
                  </div>
                )}
                <button
                  onClick={() => startExam(exam)}
                  className="w-full game-btn game-btn-primary py-2.5 rounded-xl text-sm cursor-pointer"
                >
                  {best ? 'Retake Exam' : 'Start Exam →'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* History Table */}
      {progress.examHistory.length > 0 && (
        <section className="game-card rounded-3xl p-6 space-y-4">
          <h2 className="font-display font-bold text-xl text-white">Score History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-xs text-slate-400 border-b border-slate-800">
                  <th className="py-2.5 pr-4">Exam</th>
                  <th className="py-2.5 pr-4">Score</th>
                  <th className="py-2.5 pr-4">Grade</th>
                  <th className="py-2.5 pr-4">XP</th>
                  <th className="py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {progress.examHistory.slice(0, 8).map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 pr-4 font-medium text-white">{r.examTitle}</td>
                    <td className="py-3 pr-4 font-mono text-slate-300">
                      {r.score}/{r.total} ({r.percent}%)
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                          r.passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {r.grade}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-amber-300 font-display font-bold">+{r.xpEarned}</td>
                    <td className="py-3 text-xs text-slate-500">{r.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
