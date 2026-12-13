import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Copy, FolderTree, Gamepad2, Layers, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import { ALL_LANGUAGES } from '../data/catalog';
import type { LanguageId, UiLanguage } from '../types';

const PRESET_COMBOS: {
  id: string;
  label: string;
  mode: 'app' | 'game';
  name: string;
  langs: LanguageId[];
  desc: string;
}[] = [
  {
    id: 'preset-compose-fb',
    label: 'Compose + Retrofit + Firebase + MVVM',
    mode: 'app',
    name: 'Modern Android Production App',
    langs: ['compose-ui', 'retrofit-lib', 'firebase-lib', 'mvvm-lib'],
    desc: 'Complete modern Android stack with Compose UI, REST APIs, Firebase Auth/DB & MVVM.',
  },
  {
    id: 'preset-xml-retrofit',
    label: 'Android XML + Kotlin + Retrofit + MVVM',
    mode: 'app',
    name: 'Classic Enterprise Android App',
    langs: ['xml', 'android', 'retrofit-lib', 'mvvm-lib'],
    desc: 'ConstraintLayout + ViewBinding + RecyclerView paired with Retrofit & MVVM.',
  },
  {
    id: 'preset-next-tailwind',
    label: 'Next.js + Tailwind + Express + MongoDB',
    mode: 'app',
    name: 'KodeSaaS Full-Stack Platform',
    langs: ['nextjs', 'tailwind', 'express', 'mongodb'],
    desc: 'Responsive Next.js + Tailwind frontend with Express REST API & MongoDB.',
  },
  {
    id: 'preset-game-multi',
    label: 'Compose + Firebase + Go + Docker (Game)',
    mode: 'game',
    name: 'ArenaClash 1v1 Multiplayer Game',
    langs: ['compose-ui', 'firebase-lib', 'go', 'docker'],
    desc: 'Real-time Android game with Firebase Auth/DB & fast Go matchmaking server.',
  },
];

export const StackLabView: React.FC<{ uiLanguage?: UiLanguage }> = ({ uiLanguage }) => {
  const isEnglish = uiLanguage === 'en';
  const [selected, setSelected] = useState<LanguageId[]>(['android', 'express', 'mongodb', 'docker']);
  const [mode, setMode] = useState<'app' | 'game'>('app');
  const [projectName, setProjectName] = useState('QuickMart Production App');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const toggleLang = (id: LanguageId) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev; // keep at least 2 languages mixed
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 6) return prev;
      return [...prev, id];
    });
  };

  const applyPreset = (preset: (typeof PRESET_COMBOS)[number]) => {
    setSelected(preset.langs);
    setMode(preset.mode);
    setProjectName(preset.name);
    setCheckedSteps({});
  };

  const selectedMeta = useMemo(
    () => selected.map((id) => ALL_LANGUAGES.find((l) => l.id === id)).filter(Boolean) as typeof ALL_LANGUAGES,
    [selected]
  );

  const clients = selectedMeta.filter((l) => ['Mobile', 'Frontend'].includes(l.category) || l.id === 'csharp');
  const backends = selectedMeta.filter((l) => l.category === 'Backend' && l.id !== 'csharp');
  const dataCloud = selectedMeta.filter((l) => ['Data & Cloud', 'CS & Core'].includes(l.category));

  const flowNodes = useMemo(() => {
    const nodes: string[] = [];
    if (clients.length > 0) nodes.push(clients.map((c) => `${c.icon} ${c.shortName}`).join(' + '));
    else nodes.push('📱 Client UI / Game');
    if (backends.length > 0) nodes.push(backends.map((b) => `${b.icon} ${b.shortName} API`).join(' + '));
    else nodes.push('⚡ Backend Service');
    if (mode === 'game') nodes.push('🎮 Matchmaking & Anti-Cheat');
    if (dataCloud.length > 0) nodes.push(dataCloud.map((d) => `${d.icon} ${d.shortName}`).join(' + '));
    nodes.push('🛡️ Auth • CI/CD • Monitoring');
    return nodes;
  }, [clients, backends, dataCloud, mode]);

  const slug = (projectName || 'my-stack-app')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const folderTree = useMemo(() => {
    const lines = [`${slug}/`];
    if (clients.length > 0) {
      clients.forEach((c) => {
        lines.push(`├── client-${c.id}/        # ${c.name} UI / ${mode === 'game' ? 'Game Engine' : 'App'}`);
      });
    }
    if (backends.length > 0) {
      backends.forEach((b) => {
        lines.push(`├── service-${b.id}/       # ${b.name} REST/WebSocket API`);
      });
    }
    if (mode === 'game') {
      lines.push(`├── realtime-lobby/      # Rooms, Matchmaking, ELO & Anti-Cheat`);
    }
    lines.push(`├── shared-contracts/    # API DTO schemas & OpenAPI spec`);
    lines.push(`├── docker-compose.yml   # Local one-command multi-service boot`);
    lines.push(`└── .github/workflows/   # Automated tests & deploy pipeline`);
    return lines.join('\n');
  }, [slug, clients, backends, mode]);

  const integrationCode = useMemo(() => {
    const clientName = clients[0]?.shortName || 'Client';
    const backendName = backends[0]?.shortName || 'Backend';
    const dbName = dataCloud[0]?.shortName || 'Database';

    if (mode === 'game') {
      return `// ${projectName} (${clientName} + ${backendName} + ${dbName})
// 1. Client joins real-time room with server-verified timestamp
const payload = {
  roomCode: "KS-704",
  playerId: auth.currentUser.uid,
  action: "SUBMIT_SCORE",
  score: verifiedScore,
};

// 2. Backend validates anti-cheat bounds & updates leaderboard atomically
// POST /api/v1/battles/score  (${backendName} -> ${dbName})
const res = await fetch("/api/v1/battles/score", {
  method: "POST",
  headers: { Authorization: "Bearer " + jwtToken, "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});`;
    }

    return `// ${projectName} (${clientName} + ${backendName} + ${dbName})
// Shared API Contract: Client -> ${backendName} Gateway -> ${dbName}
GET /api/v1/items?page=1&limit=20
Headers: Authorization: Bearer <JWT_TOKEN>

// Response (200 OK):
{
  "ok": true,
  "stack": [${selectedMeta.map((m) => `"${m.shortName}"`).join(', ')}],
  "data": [{ "id": "101", "title": "Production Ready Item" }]
}`;
  }, [projectName, clients, backends, dataCloud, mode, selectedMeta]);

  const checklist = [
    `Define shared JSON/OpenAPI contract between ${clients[0]?.shortName || 'Client'} & ${backends[0]?.shortName || 'API'}`,
    `Set up centralized Auth (JWT / Firebase Auth) + protected middleware`,
    `Add database indexes & input validation before writing to ${dataCloud[0]?.shortName || 'DB'}`,
    mode === 'game'
      ? `Enforce server-side timer & atomic score transactions (anti-cheat!)`
      : `Add caching (Redis) & rate limiting on public endpoints`,
    `Containerize all services with Docker Compose + GitHub Actions CI`,
  ];

  // Intelligent Stack Analysis & Dynamic Step-by-Step Build Roadmap
  const hasUi = selected.some((id) =>
    ['android', 'compose-ui', 'xml', 'react', 'nextjs', 'htmlcss', 'tailwind', 'swift', 'dart', 'csharp'].includes(id)
  );
  const hasNetworkOrBackend = selected.some((id) =>
    ['retrofit-lib', 'express', 'nodejs', 'python', 'java', 'springboot', 'go', 'rust', 'firebase-lib', 'nextjs'].includes(id)
  );
  const hasDatabase = selected.some((id) => ['firebase-lib', 'sql', 'mongodb'].includes(id));
  const hasArch = selected.some((id) => ['mvvm-lib', 'sysdesign', 'android', 'nextjs', 'springboot'].includes(id));

  const stackScore = [hasUi, hasNetworkOrBackend, hasDatabase, hasArch].filter(Boolean).length * 25;
  const warnings: string[] = [];
  if (!hasUi) warnings.push('UI layer missing — Compose, XML, React, Next.js, Flutter ya Tailwind add karo.');
  if (!hasNetworkOrBackend) warnings.push('Networking/Backend missing — Retrofit, Express, Firebase ya Go add karo.');
  if (!hasDatabase) warnings.push('Database missing — Firebase, SQL ya MongoDB add karke data persist karo.');
  if (!hasArch) warnings.push('Architecture missing — MVVM ya SysDesign add karke code clean & scalable rakho.');

  const roadmapSteps = [
    {
      phase: 'Step 1 • Planning & Architecture (Day 1)',
      detail: `Screens list banao aur ${selectedMeta.map((m) => m.shortName).join(' + ')} ke folders & clean data contracts define karo.`,
    },
    {
      phase: `Step 2 • UI Foundation (${clients.map((c) => c.shortName).join(' / ') || 'Client UI'})`,
      detail: `Pehle core screens design karo (${
        selected.includes('compose-ui')
          ? 'Jetpack Compose + Material 3 + NavHost'
          : selected.includes('xml')
          ? 'XML ConstraintLayout + ViewBinding + RecyclerView'
          : selected.includes('tailwind')
          ? 'Responsive Tailwind Grid + Mobile-First Cards'
          : 'Responsive Components & Navigation'
      }) using dummy state.`,
    },
    {
      phase: `Step 3 • Data & Networking (${
        selected.includes('retrofit-lib') ? 'Retrofit' : selected.includes('firebase-lib') ? 'Firebase' : backends[0]?.shortName || 'API Layer'
      })`,
      detail: `${
        selected.includes('retrofit-lib')
          ? 'Retrofit interface, baseUrl("/"), OkHttp Auth Interceptor aur IOException/HttpException wrapper banao.'
          : ''
      } ${
        selected.includes('firebase-lib')
          ? 'Firebase Auth + Firestore callbackFlow + UID-based Security Rules setup karo.'
          : ''
      } ${
        !selected.includes('retrofit-lib') && !selected.includes('firebase-lib')
          ? 'REST/JSON endpoints, input validation, JWT auth middleware aur proper status codes (200/201/401/500) banao.'
          : ''
      }`.trim(),
    },
    {
      phase: `Step 4 • State & Architecture (${selected.includes('mvvm-lib') ? 'MVVM + Clean Arch' : 'State Layer'})`,
      detail:
        mode === 'game'
          ? 'Game loop, physics/scoring state, anti-cheat server validation & real-time room sync connect karo.'
          : 'Loading / Success / Error sealed UiState, StateFlow/Store aur Repository pattern se UI ko data se connect karo.',
    },
    {
      phase: 'Step 5 • Testing, Security & Polish',
      detail: 'Edge cases (no internet, empty state, slow loading, invalid inputs) handle karo + unit tests & responsive checks chalao.',
    },
    {
      phase: 'Step 6 • Ship & Deploy Live',
      detail: `${
        selected.includes('docker') ? 'Docker Compose multi-stage build + ' : ''
      }GitHub push, environment secrets secure karna, aur live production deploy (Play Store / Vercel / Cloud)!`,
    },
  ];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <section className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/40 text-violet-300 text-[11px] font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" /> Multi-Language Stack Lab
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
              {isEnglish
                ? 'Combine 2+ Languages to Build Company-Level Apps & Games'
                : '2+ Languages Mix Karke Company-Level App ya Game Banao!'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              {isEnglish
                ? 'Pick your custom stack to instantly generate an architecture flow, monorepo tree, integration contract, and launch roadmap.'
                : 'Apna custom combo pick karo — architecture flow, monorepo folder tree, integration code & production checklist instant generate hoga!'}
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setMode('app')}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold border-2 flex items-center gap-1.5 cursor-pointer transition ${
                mode === 'app'
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" /> Company App
            </button>
            <button
              onClick={() => setMode('game')}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold border-2 flex items-center gap-1.5 cursor-pointer transition ${
                mode === 'game'
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Gamepad2 className="w-4 h-4" /> Company Game
            </button>
          </div>
        </div>

        {/* Preset Combos */}
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> 1-Click Popular Combos:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PRESET_COMBOS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className="text-left p-3 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-violet-400/70 transition cursor-pointer space-y-1"
              >
                <div className="text-[10px] font-bold uppercase text-cyan-300">
                  {p.mode === 'game' ? '🎮 Game Stack' : '🏢 App Stack'}
                </div>
                <div className="text-xs font-display font-bold text-white leading-snug">{p.label}</div>
                <div className="text-[11px] text-slate-400 line-clamp-2">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Builder Controls */}
      <section className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg text-white">
              Select 2–6 Languages ({selected.length}/6 selected)
            </h2>
            <p className="text-xs text-slate-400">Click chips to mix &amp; match your dream architecture.</p>
          </div>
          <input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Project Name..."
            className="bg-[#060911] border-2 border-slate-800 focus:border-cyan-400 focus:outline-none rounded-xl px-4 py-2 text-sm text-white w-full sm:w-72"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL_LANGUAGES.map((lang) => {
            const active = selected.includes(lang.id);
            return (
              <button
                key={lang.id}
                onClick={() => toggleLang(lang.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold border-2 transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-md shadow-emerald-500/15'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                <span>{lang.icon}</span>
                <span>{lang.shortName}</span>
                {active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Smart Stack Analysis & Step-by-Step Build Roadmap */}
      <section className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Smart Stack Analysis &amp; Step-by-Step Guide
            </h2>
            <p className="text-xs text-slate-400">
              Selected stack ko analyze karke exact batata hai kaise-kaise step follow karke project complete hoga!
            </p>
          </div>
          <span
            className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-bold border-2 ${
              stackScore === 100
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : stackScore >= 75
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-amber-500/20 border-amber-400 text-amber-300'
            }`}
          >
            Stack Readiness: {stackScore}%
          </span>
        </div>

        {warnings.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-1">
            <div className="text-xs font-bold text-amber-300">⚠️ Recommendations to complete your stack:</div>
            <ul className="list-disc list-inside text-xs text-amber-100/90 space-y-0.5">
              {warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {roadmapSteps.map((rs, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900/75 border border-slate-800 space-y-1.5">
              <div className="text-xs font-display font-bold text-emerald-300">{rs.phase}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{rs.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Auto-Generated Blueprint */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Flow + Folder Structure */}
        <div className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="space-y-2.5">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-violet-400" />
              Live Architecture Flow
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {flowNodes.map((node, i) => (
                <React.Fragment key={i}>
                  <span className="px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/40 text-xs font-semibold text-white">
                    {node}
                  </span>
                  {i < flowNodes.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-amber-300 flex items-center gap-1.5">
                <FolderTree className="w-4 h-4" /> Generated Monorepo Tree
              </h3>
              <button
                onClick={() => handleCopy('tree', folderTree)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[11px] text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" /> {copiedKey === 'tree' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="bg-[#060911] border border-slate-800 rounded-2xl p-4 text-xs text-slate-200 overflow-x-auto leading-relaxed">
              <code>{folderTree}</code>
            </pre>
          </div>
        </div>

        {/* Integration Contract + Production Checklist */}
        <div className="game-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-cyan-300">
                ⚡ Starter Integration Contract
              </h3>
              <button
                onClick={() => handleCopy('code', integrationCode)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[11px] text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" /> {copiedKey === 'code' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="bg-[#060911] border border-slate-800 rounded-2xl p-4 text-xs text-emerald-200 overflow-x-auto leading-relaxed">
              <code>{integrationCode}</code>
            </pre>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-sm text-emerald-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Company-Level Launch Checklist
            </h3>
            <div className="space-y-2">
              {checklist.map((item, idx) => {
                const key = `${slug}-${idx}`;
                const done = Boolean(checkedSteps[key]);
                return (
                  <button
                    key={key}
                    onClick={() => setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }))}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-start gap-2.5 transition cursor-pointer ${
                      done
                        ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-200 line-through opacity-85'
                        : 'bg-slate-900/70 border-slate-800 text-slate-200 hover:border-slate-600'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${done ? 'text-emerald-400' : 'text-slate-600'}`}
                    />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
