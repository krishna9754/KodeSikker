import React from 'react';
import {
  Award,
  BookOpen,
  Bug,
  Cloud,
  FileCode2,
  Flame,
  Heart,
  Layers,
  Map,
  Rocket,
  ShieldCheck,
  Tv2,
  X,
  Zap,
} from 'lucide-react';
import type { NavTab, UserProgress } from '../types';
import { getLevelInfo } from '../lib/firebaseSync';
import { getStrings } from '../lib/i18n';
import { ALL_LANGUAGES } from '../data/catalog';

interface AppSidebarProps {
  progress: UserProgress;
  activeTab: NavTab;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectTab: (tab: NavTab) => void;
  onRefillHearts: () => void;
}

const NAV_ITEMS: { id: NavTab; icon: React.ReactNode; badge?: string }[] = [
  { id: 'map', icon: <Map className="w-4 h-4" /> },
  { id: 'study', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'arena', icon: <FileCode2 className="w-4 h-4" /> },
  { id: 'stacklab', icon: <Layers className="w-4 h-4" />, badge: 'NEW' },
  { id: 'videos', icon: <Tv2 className="w-4 h-4" /> },
  { id: 'exams', icon: <Award className="w-4 h-4" /> },
  { id: 'projects', icon: <Rocket className="w-4 h-4" /> },
  { id: 'bughunt', icon: <Bug className="w-4 h-4" /> },
  { id: 'firebase', icon: <Cloud className="w-4 h-4" /> },
];

export const AppSidebar: React.FC<AppSidebarProps> = ({
  progress,
  activeTab,
  mobileOpen,
  onCloseMobile,
  onSelectTab,
  onRefillHearts,
}) => {
  const lvl = getLevelInfo(progress.xp);
  const t = getStrings(progress.uiLanguage);
  const initial = (progress.playerName || 'K').trim().charAt(0).toUpperCase();

  const content = (
    <div className="flex flex-col h-full bg-[#0b101d] border-r-2 border-slate-800/90 w-64 shrink-0">
      {/* Brand Header */}
      <div className="px-4 py-4 flex items-center justify-between border-b border-slate-800/80">
        <button
          onClick={() => {
            onSelectTab('map');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-violet-600/25">
            <div className="w-full h-full rounded-[9px] bg-[#0e1424] flex items-center justify-center font-display font-bold text-sm text-emerald-300">
              KS
            </div>
          </div>
          <div>
            <div className="font-display font-bold text-base tracking-wide text-white leading-tight">
              KODE <span className="text-emerald-400">SIKKER</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              {ALL_LANGUAGES.length} Tech Tracks
            </div>
          </div>
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Player Profile Card at Top of Side Menu */}
      <div className="p-3.5 border-b border-slate-800/80">
        <button
          onClick={() => {
            onSelectTab('firebase');
            onCloseMobile();
          }}
          title="Edit profile name & cloud sync"
          className="w-full text-left p-3 rounded-2xl bg-gradient-to-br from-violet-600/18 via-slate-900 to-cyan-600/12 border border-violet-500/35 hover:border-violet-400/70 transition cursor-pointer space-y-2.5"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-emerald-400 flex items-center justify-center font-display font-bold text-lg text-slate-950 shrink-0 shadow">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display font-bold text-sm text-white truncate">
                {progress.playerName}
              </div>
              <div className="text-[11px] text-slate-300 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">LVL {lvl.level} • {lvl.title}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-semibold">
              <span className="flex items-center gap-1 text-amber-300">
                <Zap className="w-3 h-3 fill-amber-400 text-amber-400" />
                {progress.xp} XP
              </span>
              <span className="text-slate-400">
                {lvl.currentXp}/{lvl.neededXp}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full xp-bar-fill rounded-full transition-all duration-500"
                style={{ width: `${Math.max(4, lvl.percent)}%` }}
              />
            </div>
          </div>
        </button>

        {/* Mini Streak & Hearts */}
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <div className="flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-display font-bold text-xs">
            <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {progress.streak}d Streak
          </div>
          <button
            onClick={onRefillHearts}
            title="Click to refill hearts"
            className="flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-display font-bold text-xs hover:bg-rose-500/20 cursor-pointer transition"
          >
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            {progress.hearts}/{progress.maxHearts}
          </button>
        </div>
      </div>

      {/* Vertical Navigation Links */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-display font-semibold transition cursor-pointer ${
                active
                  ? 'bg-violet-600/90 text-white border-b-2 border-violet-300 shadow-lg shadow-violet-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/75 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                {item.icon}
                <span className="truncate">{t.nav[item.id]}</span>
              </span>
              {item.badge && !active && (
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold uppercase border border-emerald-500/35">
                  {item.badge}
                </span>
              )}
              {item.id === 'firebase' && progress.firebaseEnabled && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" title="Firebase Connected" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar (never scrolls with page!) */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 h-screen z-40 shrink-0">{content}</aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/65 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10 h-full shadow-2xl">{content}</div>
        </div>
      )}
    </>
  );
};
