import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Copy, FolderTree, Layers, Rocket, Sparkles } from 'lucide-react';
import { PROJECT_MISSIONS } from '../data/projects';
import type { ProjectMission, ProjectStep, UserProgress } from '../types';

interface ProjectsViewProps {
  progress: UserProgress;
  onToggleStep: (step: ProjectStep) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ progress, onToggleStep }) => {
  const [tierFilter, setTierFilter] = useState<'All' | 'Beginner' | 'Company Level' | 'Game'>('All');
  const [selected, setSelected] = useState<ProjectMission>(PROJECT_MISSIONS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    tierFilter === 'All'
      ? PROJECT_MISSIONS
      : tierFilter === 'Game'
      ? PROJECT_MISSIONS.filter((p) => p.isGame)
      : PROJECT_MISSIONS.filter((p) => p.tier === tierFilter);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="game-card rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-2">
            <Rocket className="w-7 h-7 text-emerald-400" />
            Native Android Project Studio
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Beginner se le kar Company-Level production apps tak — Firebase Auth/Firestore, Retrofit, Hilt DI, Clean Arch & unit tests!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Beginner', 'Company Level', 'Game'] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => {
                setTierFilter(tier);
                const list =
                  tier === 'All'
                    ? PROJECT_MISSIONS
                    : tier === 'Game'
                    ? PROJECT_MISSIONS.filter((p) => p.isGame)
                    : PROJECT_MISSIONS.filter((p) => p.tier === tier);
                if (list.length > 0 && !list.some((x) => x.id === selected.id)) {
                  setSelected(list[0]);
                }
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer ${
                tierFilter === tier
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tier === 'Game' ? '🎮 Games' : tier}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Project Selector Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          {filtered.map((proj) => {
            const done = proj.steps.filter((s) => progress.completedProjectSteps.includes(s.id)).length;
            const pct = Math.round((done / proj.steps.length) * 100);
            const active = selected.id === proj.id;
            return (
              <button
                key={proj.id}
                onClick={() => setSelected(proj)}
                className={`w-full text-left game-card rounded-2xl p-4 space-y-2.5 border-2 cursor-pointer transition ${
                  active ? 'border-emerald-400 bg-emerald-500/8' : 'border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                        proj.tier === 'Company Level'
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                          : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                      }`}
                    >
                      {proj.tier}
                    </span>
                    {proj.isGame && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border bg-rose-500/15 border-rose-500/40 text-rose-300">
                        🎮 Game
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-display font-bold text-amber-300">+{proj.xpTotal} XP</span>
                </div>
                <div className="font-display font-bold text-base text-white">{proj.title}</div>
                <div className="text-xs text-slate-400 leading-snug">{proj.subtitle}</div>
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {done}/{proj.steps.length}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Project Blueprint Detail */}
        <div className="lg:col-span-8 space-y-5">
          <div className="game-card rounded-3xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                  {selected.tier} • Estimated: {selected.duration}
                </div>
                <h2 className="text-2xl font-display font-bold text-white mt-0.5">{selected.title}</h2>
                <p className="text-sm text-slate-300 mt-1">{selected.subtitle}</p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {selected.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Architecture Flow */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5">
              <div className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Architecture Data Flow
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {selected.architectureFlow.map((node, i) => (
                  <React.Fragment key={node}>
                    <span className="px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/40 text-xs font-semibold text-white">
                      {node}
                    </span>
                    {i < selected.architectureFlow.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Folder Structure */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <FolderTree className="w-4 h-4 text-amber-400" /> Recommended Folder Structure
              </div>
              <pre className="bg-[#060911] border border-slate-800 rounded-2xl p-4 text-xs text-slate-300 overflow-x-auto leading-relaxed">
                <code>{selected.folderStructure}</code>
              </pre>
            </div>

            {/* Resume / Interview Pitch */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-amber-300">Resume / Interview Pitch</div>
                <p className="text-xs text-amber-100/90 mt-1 leading-relaxed">{selected.interviewPitch}</p>
              </div>
            </div>

            {/* Highlights & Bonus Upgrades */}
            {(selected.highlights || selected.upgrades) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selected.highlights && (
                  <div className="p-4 rounded-2xl bg-emerald-500/8 border border-emerald-500/30 space-y-2">
                    <div className="text-xs font-bold text-emerald-300">🔥 Key Features You&apos;ll Build</div>
                    <ul className="list-disc list-inside text-xs text-slate-200 space-y-1">
                      {selected.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selected.upgrades && (
                  <div className="p-4 rounded-2xl bg-violet-500/8 border border-violet-500/30 space-y-2">
                    <div className="text-xs font-bold text-violet-300">🚀 Bonus Level-Up Ideas</div>
                    <ul className="list-disc list-inside text-xs text-slate-200 space-y-1">
                      {selected.upgrades.map((u, i) => (
                        <li key={i}>{u}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Interactive Step Milestones */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-xl text-white">Build Milestones (Click to Complete!)</h3>
            {selected.steps.map((step, idx) => {
              const done = progress.completedProjectSteps.includes(step.id);
              return (
                <div
                  key={step.id}
                  className={`game-card rounded-3xl p-5 space-y-3 border-2 ${
                    done ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => onToggleStep(step)}
                        className={`mt-0.5 w-7 h-7 rounded-lg border-2 flex items-center justify-center transition cursor-pointer shrink-0 ${
                          done
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'bg-slate-900 border-slate-600 hover:border-emerald-400 text-transparent'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-bold text-base text-white">
                            Step {idx + 1}: {step.title}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-[11px] font-mono text-cyan-300">
                            {step.fileName}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">{step.description}</p>
                      </div>
                    </div>
                    <span className="text-xs font-display font-bold text-amber-300 shrink-0">+{step.xp} XP</span>
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => handleCopy(step.id, step.code)}
                      className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-[11px] text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedId === step.id ? 'Copied!' : 'Copy'}
                    </button>
                    <pre className="bg-[#060911] border border-slate-800 rounded-2xl p-4 pr-20 text-xs text-emerald-200 overflow-x-auto leading-relaxed">
                      <code>{step.code}</code>
                    </pre>
                  </div>

                  <div className="p-3 rounded-xl bg-rose-500/8 border border-rose-500/30 flex items-start gap-2 text-xs text-rose-200">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-rose-300">Common Mistake: </strong>
                      {step.commonMistake}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
