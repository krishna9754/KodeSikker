import type { LanguageOption, Quest, Track } from '../types';

export const NEW_LANGUAGES: LanguageOption[] = [
  { id: 'nextjs', name: 'Next.js (App Router)', shortName: 'Next.js', category: 'Frontend', tagline: 'SSR, Server Components, API Routes & SEO', icon: '▲', hex: '#e2e8f0', badge: 'Full-Stack React', fileExt: 'tsx', trackIds: ['nextjs-core'] },
  { id: 'react', name: 'React.js', shortName: 'React', category: 'Frontend', tagline: 'Hooks, State, Effects, Context & Performance', icon: '⚛️', hex: '#38bdf8', badge: 'UI Leader', fileExt: 'tsx', trackIds: ['react-core'] },
  { id: 'htmlcss', name: 'HTML & CSS', shortName: 'HTML/CSS', category: 'Frontend', tagline: 'Semantic HTML, Flexbox, Grid & Responsive Design', icon: '🌐', hex: '#f97316', badge: 'Web Base', fileExt: 'html', trackIds: ['htmlcss-core'] },
  { id: 'express', name: 'Express.js', shortName: 'Express', category: 'Backend', tagline: 'REST APIs, Middleware, JWT Auth & Error Handling', icon: '🚂', hex: '#4ade80', badge: 'Node API', fileExt: 'js', trackIds: ['express-core'] },
  { id: 'nodejs', name: 'Node.js', shortName: 'Node.js', category: 'Backend', tagline: 'Event Loop, Streams, Async I/O & Scaling', icon: '🟢', hex: '#22c55e', badge: 'JS Runtime', fileExt: 'js', trackIds: ['nodejs-core'] },
  { id: 'springboot', name: 'Spring Boot', shortName: 'Spring', category: 'Backend', tagline: 'REST Controllers, JPA, Dependency Injection & Auth', icon: '🍃', hex: '#84cc16', badge: 'Java Backend', fileExt: 'java', trackIds: ['springboot-core'] },
  { id: 'csharp', name: 'C# / .NET', shortName: 'C#', category: 'Backend', tagline: 'LINQ, Async/Await, OOP & ASP.NET APIs', icon: '💜', hex: '#a78bfa', badge: 'Enterprise & Games', fileExt: 'cs', trackIds: ['csharp-core'] },
  { id: 'dsa', name: 'DSA & Algorithms', shortName: 'DSA', category: 'CS & Core', tagline: 'Arrays, Two Pointers, Sliding Window, Trees & DP', icon: '🧠', hex: '#f43f5e', badge: 'FAANG Prep', fileExt: 'kt', trackIds: ['dsa-core'] },
  { id: 'sysdesign', name: 'System Design', shortName: 'SysDesign', category: 'CS & Core', tagline: 'Load Balancers, Caching, Sharding & Rate Limiting', icon: '🏗️', hex: '#eab308', badge: 'Senior Level', fileExt: 'txt', trackIds: ['sysdesign-core'] },
  { id: 'mongodb', name: 'MongoDB & NoSQL', shortName: 'MongoDB', category: 'Data & Cloud', tagline: 'Documents, Aggregation Pipeline, Indexes & Schema', icon: '🌿', hex: '#10b981', badge: 'NoSQL DB', fileExt: 'js', trackIds: ['mongodb-core'] },
  { id: 'docker', name: 'Docker & DevOps', shortName: 'Docker', category: 'Data & Cloud', tagline: 'Containers, Multi-Stage Dockerfile, Compose & CI/CD', icon: '🐳', hex: '#0ea5e9', badge: 'Cloud Deploy', fileExt: 'dockerfile', trackIds: ['docker-core'] },
];

export const NEW_TRACKS: Track[] = [
  { id: 'nextjs-core', name: 'Next.js Nexus', tagline: 'App Router, Server Components & Full-Stack APIs', color: 'slate', hex: '#e2e8f0', icon: '▲', bossName: 'Hydration Phantom', totalQuests: 4 },
  { id: 'react-core', name: 'React Forge', tagline: 'Components, useState, useEffect & Memoization', color: 'sky', hex: '#38bdf8', icon: '⚛️', bossName: 'Re-Render Storm', totalQuests: 4 },
  { id: 'htmlcss-core', name: 'Web Canvas', tagline: 'Semantic HTML, Flexbox, Grid & Mobile-First CSS', color: 'orange', hex: '#f97316', icon: '🌐', bossName: 'Overflow Monster', totalQuests: 4 },
  { id: 'express-core', name: 'Express Station', tagline: 'REST Routing, Middleware, JWT Auth & Error Safety', color: 'emerald', hex: '#4ade80', icon: '🚂', bossName: 'Unhandled Rejection', totalQuests: 4 },
  { id: 'nodejs-core', name: 'Node Core', tagline: 'Modules, Event Loop, Streams & Production Security', color: 'green', hex: '#22c55e', icon: '🟢', bossName: 'Blocked Loop Giant', totalQuests: 4 },
  { id: 'springboot-core', name: 'Spring Sanctuary', tagline: 'REST APIs, Services, JPA & Exception Advice', color: 'lime', hex: '#84cc16', icon: '🍃', bossName: 'Bean Cycle Dragon', totalQuests: 4 },
  { id: 'csharp-core', name: 'C# Citadel', tagline: 'LINQ, Null Safety, Tasks & ASP.NET Core', color: 'violet', hex: '#a78bfa', icon: '💜', bossName: 'NullRef Wraith', totalQuests: 4 },
  { id: 'dsa-core', name: 'DSA Arena', tagline: 'Two Pointers, Hashing, Sliding Window & DP', color: 'rose', hex: '#f43f5e', icon: '🧠', bossName: 'TLE Colossus', totalQuests: 4 },
  { id: 'sysdesign-core', name: 'Architecture Spire', tagline: 'Caching, Queues, Rate Limiting & Scalability', color: 'amber', hex: '#eab308', icon: '🏗️', bossName: 'Single-Point-of-Failure', totalQuests: 4 },
  { id: 'mongodb-core', name: 'Mongo Oasis', tagline: 'Queries, Indexes & Aggregation Pipelines', color: 'emerald', hex: '#10b981', icon: '🌿', bossName: 'CollScan Leviathan', totalQuests: 4 },
  { id: 'docker-core', name: 'Docker Shipyard', tagline: 'Images, Multi-Stage Builds, Compose & Security', color: 'cyan', hex: '#0ea5e9', icon: '🐳', bossName: 'Bloated Image Titan', totalQuests: 4 },
];

export const NEW_QUESTS: Quest[] = [
  // NEXT.JS
  {
    id: 'nx-1', trackId: 'nextjs-core', order: 1, level: 'Beginner', title: 'Server vs Client Components', subtitle: 'Default Server Components & "use client" directive', xp: 100, durationMin: 6,
    story: 'Next.js App Router me har component default Server Component hota hai — bundle size 0 KB bhejo browser ko!',
    concepts: [{ heading: '"use client" Directive', explanation: 'Sirf jab hooks (`useState`, `useEffect`) ya `onClick` chahiye tabhi top line par `"use client"` lagao.', code: `"use client";\nimport { useState } from "react";\nexport default function Counter() { ... }` }],
    challenge: {
      title: 'Mission: Fix Client Hook Component', prompt: 'Component ke top line par `"use client";` lagao taaki `useState` error na de.',
      starterCode: `import { useState } from "react";\nexport default function LikeBtn() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>{likes}</button>;\n}`,
      solutionCode: `"use client";\nimport { useState } from "react";\nexport default function LikeBtn() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>{likes}</button>;\n}`,
      hints: ['File ki line 1 par `"use client";` likho.'],
      rules: [{ pattern: '["\']use client["\']', mustExist: true, errorTitle: '`"use client"` missing!', errorHint: 'Interactive hooks (`useState`) Next.js App Router me `"use client"` directive require karte hain.' }],
      successMessage: 'Next.js App Router mastered! ▲',
    },
    quickCheck: [{ question: 'Static SEO-friendly landing page ko default kya rakhna chahiye?', options: ['Server Component', 'Client Component', 'Iframe'], correctIndex: 0, explanation: 'Server Components faster load aur best SEO dete hain.' }],
  },
  {
    id: 'nx-2', trackId: 'nextjs-core', order: 2, level: 'Intermediate', title: 'Route Handlers (`route.ts`)', subtitle: 'Built-in full-stack backend APIs in Next.js', xp: 140, durationMin: 8,
    story: 'Alag server banaye bina `app/api/health/route.ts` se production REST endpoint banao!',
    concepts: [{ heading: 'GET Handler', explanation: '`NextResponse.json()` se clean JSON response bhejo.', code: `import { NextResponse } from "next/server";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}` }],
    challenge: {
      title: 'Mission: Create GET Endpoint', prompt: '`export async function GET()` banao jo `NextResponse.json({ ok: true })` return kare.',
      starterCode: `import { NextResponse } from "next/server";\n// export async function GET()`,
      solutionCode: `import { NextResponse } from "next/server";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}`,
      hints: ['`export async function GET()` aur `NextResponse.json(...)` likho.'],
      rules: [
        { pattern: 'export\\s+async\\s+function\\s+GET', mustExist: true, errorTitle: '`export async function GET` missing', errorHint: 'Next.js App Router HTTP verb ke naam se function export karta hai.' },
        { pattern: 'NextResponse\\.json', mustExist: true, errorTitle: '`NextResponse.json` missing', errorHint: 'JSON response return karne ke liye `NextResponse.json(...)` use karo.' },
      ],
      successMessage: 'Full-stack Next.js API ready! ⚡',
    },
    quickCheck: [{ question: 'Next.js me file-based dynamic route `[id]` kahan access hota hai?', options: ['params.id', 'window.id', 'CSS'], correctIndex: 0, explanation: 'Dynamic segments `params` object me milte hain.' }],
  },
  {
    id: 'nx-3', trackId: 'nextjs-core', order: 3, level: 'Advanced', title: 'Server Actions & Revalidation', subtitle: 'Zero-API-boilerplate secure form mutations', xp: 180, durationMin: 10,
    story: 'Direct form submit par server code run karo with `"use server"` + `revalidatePath`!',
    concepts: [{ heading: 'Server Action', explanation: 'DB write karo aur instant cached UI refresh karo.', code: `"use server";\nimport { revalidatePath } from "next/cache";\nexport async function addPost() { revalidatePath("/posts"); }` }],
    challenge: {
      title: 'Mission: Build Server Action', prompt: '`"use server";` aur `revalidatePath("/posts")` use karke `savePost` banao.',
      starterCode: `export async function savePost() {\n  // "use server" + revalidatePath\n}`,
      solutionCode: `"use server";\nimport { revalidatePath } from "next/cache";\nexport async function savePost() {\n  revalidatePath("/posts");\n}`,
      hints: ['Top par `"use server";` aur andar `revalidatePath("/posts")` likho.'],
      rules: [
        { pattern: '["\']use server["\']', mustExist: true, errorTitle: '`"use server"` missing', errorHint: 'Server Action declare karne ke liye `"use server";` zaroori hai.' },
        { pattern: 'revalidatePath\\s*\\(', mustExist: true, errorTitle: '`revalidatePath` missing', errorHint: 'UI cache update karne ke liye `revalidatePath(...)` call karo.' },
      ],
      successMessage: 'Server Actions mastered! 🔥',
    },
    quickCheck: [{ question: 'Images optimize aur CLS rokne ke liye Next.js component?', options: ['<img>', '<Image /> from next/image', '<picture>'], correctIndex: 1, explanation: '`next/image` auto WebP/AVIF + lazy loading deta hai.' }],
  },
  {
    id: 'nx-4', trackId: 'nextjs-core', order: 4, level: 'Boss', title: 'BOSS: Dynamic Metadata & SEO', subtitle: 'Hydration Phantom ko harao', xp: 250, durationMin: 12,
    story: '⚔️ BOSS BATTLE: Har product page par same Google title dikh raha hai! `export async function generateMetadata` banao.',
    concepts: [{ heading: 'generateMetadata', explanation: 'Per-route dynamic title & OpenGraph tags generate karo.', code: `export async function generateMetadata({ params }) {\n  return { title: "Kode Sikker" };\n}` }],
    challenge: {
      title: 'Boss Fight: SEO Metadata', prompt: '`export async function generateMetadata()` banao jo `{ title: ... }` return kare.',
      starterCode: `// generateMetadata export karo`,
      solutionCode: `export async function generateMetadata() {\n  return { title: "Kode Sikker Course" };\n}`,
      hints: ['`export async function generateMetadata() { return { title: "..." }; }` likho.'],
      rules: [{ pattern: 'generateMetadata', mustExist: true, errorTitle: '`generateMetadata` missing', errorHint: 'App Router dynamic SEO ke liye `generateMetadata` export karo.' }],
      successMessage: 'BOSS DEFEATED! 🏆 Next.js Nexus clear!',
    },
    quickCheck: [{ question: 'Client/Server HTML mismatch error kya kehlata hai?', options: ['Hydration mismatch', 'CSS bug', '404'], correctIndex: 0, explanation: 'Random values (`Date.now()`, `Math.random()`) render me direct use karne se hydration mismatch hota hai.' }],
  },

  // REACT
  {
    id: 'rc-1', trackId: 'react-core', order: 1, level: 'Beginner', title: 'useState & Immutable Updates', subtitle: 'State mutate kiya to re-render nahi hoga!', xp: 100, durationMin: 6,
    story: 'React Forge ka golden rule: state arrays/objects ko hamesha copy karke update karo (`[...items, newItem]`)!',
    concepts: [{ heading: 'Immutable Array Update', explanation: '`.push()` mutate karta hai — spread operator `[...prev, item]` use karo.', code: `setItems(prev => [...prev, "Kotlin"]);` }],
    challenge: {
      title: 'Mission: Immutable Add Item', prompt: '`items.push(...)` hata kar `setItems(prev => [...prev, item])` likho.',
      starterCode: `function add(item) {\n  items.push(item);\n  setItems(items);\n}`,
      solutionCode: `function add(item) {\n  setItems(prev => [...prev, item]);\n}`,
      hints: ['`setItems(prev => [...prev, item]);` use karo.'],
      rules: [
        { pattern: '\\.push\\s*\\(', mustExist: false, errorTitle: '`.push()` mutation bug!', errorHint: 'React direct state mutation detect nahi karta — spread operator use karo!' },
        { pattern: '\\.\\.\\.prev', mustExist: true, errorTitle: 'Spread `[...prev, item]` missing', errorHint: 'Naya array banane ke liye `[...prev, item]` likho.' },
      ],
      successMessage: 'Clean React state! ⚛️',
    },
    quickCheck: [{ question: 'List items render karte waqt `key={item.id}` kyu zaroori hai?', options: ['CSS styling', 'Efficient reconciliation & state preservation', 'Security'], correctIndex: 1, explanation: 'Stable keys prevent wrong DOM updates.' }],
  },
  {
    id: 'rc-2', trackId: 'react-core', order: 2, level: 'Intermediate', title: 'useEffect & Cleanup', subtitle: 'Timer/listener memory leaks roko', xp: 140, durationMin: 8,
    story: 'Har `setInterval` ya `addEventListener` ke saath cleanup function return karna senior skill hai!',
    concepts: [{ heading: 'Effect Cleanup', explanation: 'Unmount hone par resources free karo.', code: `useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);` }],
    challenge: {
      title: 'Mission: Clean Up Interval', prompt: '`useEffect` ke andar `return () => clearInterval(id);` add karo.',
      starterCode: `useEffect(() => {\n  const id = setInterval(tick, 1000);\n}, []);`,
      solutionCode: `useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);`,
      hints: ['`return () => clearInterval(id);` likho.'],
      rules: [{ pattern: 'clearInterval\\s*\\(', mustExist: true, errorTitle: '`clearInterval` cleanup missing!', errorHint: 'Memory leak rokne ke liye `return () => clearInterval(id);` add karo.' }],
      successMessage: 'Zero React leaks! ⚡',
    },
    quickCheck: [{ question: '`useEffect(..., [])` empty dependency array ka matlab?', options: ['Har render pe', 'Mount par ek baar', 'Kabhi nahi'], correctIndex: 1, explanation: 'Empty deps = runs once on mount.' }],
  },
  {
    id: 'rc-3', trackId: 'react-core', order: 3, level: 'Advanced', title: 'useMemo Optimization', subtitle: 'Heavy filter/sort har render pe mat chalao', xp: 180, durationMin: 10,
    story: '10,000 items list fast rakhni hai? `useMemo` se derived calculation cache karo!',
    concepts: [{ heading: 'Memoized Value', explanation: 'Dependencies badalne par hi recompute hota hai.', code: `const filtered = useMemo(() => items.filter(x => x.active), [items]);` }],
    challenge: {
      title: 'Mission: Memoize Filter', prompt: '`useMemo(() => ..., [items])` wrap karo.',
      starterCode: `const active = items.filter(i => i.active);`,
      solutionCode: `const active = useMemo(() => items.filter(i => i.active), [items]);`,
      hints: ['`useMemo(() => items.filter(i => i.active), [items])` likho.'],
      rules: [{ pattern: 'useMemo\\s*\\(', mustExist: true, errorTitle: '`useMemo` missing', errorHint: 'Heavy computation cache karne ke liye `useMemo` use karo.' }],
      successMessage: 'Butter-smooth 60 FPS React! 🔥',
    },
    quickCheck: [{ question: 'Function reference stabilize karne ka React hook?', options: ['useCallback', 'useRef', 'useId'], correctIndex: 0, explanation: '`useCallback` memoized function return karta hai.' }],
  },
  {
    id: 'rc-4', trackId: 'react-core', order: 4, level: 'Boss', title: 'BOSS: Custom Hook `useLocalStorage`', subtitle: 'Re-Render Storm ko reusable hook se harao', xp: 250, durationMin: 12,
    story: '⚔️ BOSS BATTLE: Har component me logic copy-paste karne se bacho — custom hook `use...` banao!',
    concepts: [{ heading: 'Custom Hook Rule', explanation: 'Naam hamesha `use` se start hota hai.', code: `function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  return [on, () => setOn(v => !v)];\n}` }],
    challenge: {
      title: 'Boss Fight: Custom Hook', prompt: '`function useToggle()` banao jo `useState` use kare.',
      starterCode: `// function useToggle()`,
      solutionCode: `function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  return [on, () => setOn(v => !v)];\n}`,
      hints: ['`function useToggle` aur `useState` use karo.'],
      rules: [
        { pattern: 'function\\s+use[A-Z]\\w*', mustExist: true, errorTitle: 'Hook naam `use...` se start karo!', errorHint: 'React Rules of Hooks: custom hook ka naam `use` prefix se start hona chahiye.' },
        { pattern: 'useState\\s*\\(', mustExist: true, errorTitle: '`useState` missing', errorHint: 'Andar `useState` call karo.' },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 React Forge clear!',
    },
    quickCheck: [{ question: 'React hooks `if` condition ke andar call kar sakte hain?', options: ['Haan', 'Nahi — hamesha top-level par call karo'], correctIndex: 1, explanation: 'Consistent call order React state tracking ke liye mandatory hai.' }],
  },

  // EXPRESS.JS
  {
    id: 'ex-1', trackId: 'express-core', order: 1, level: 'Beginner', title: 'REST Route & Status Codes', subtitle: 'Proper 200, 201, 400, 404 responses bhejo', xp: 100, durationMin: 6,
    story: 'Express Station me backend APIs banana super fast hai — clean routes aur proper HTTP status codes likho!',
    concepts: [{ heading: 'Express GET/POST', explanation: '`res.status(201).json(...)` REST best practice hai.', code: `app.post("/users", (req, res) => {\n  res.status(201).json({ created: true });\n});` }],
    challenge: {
      title: 'Mission: Create REST Route', prompt: '`app.get("/health", (req, res) => res.status(200).json({ ok: true }))` likho.',
      starterCode: `// app.get("/health", ...) banao`,
      solutionCode: `app.get("/health", (req, res) => {\n  return res.status(200).json({ ok: true });\n});`,
      hints: ['`app.get("/health", (req, res) => ...)` aur `res.status(200).json(...)` likho.'],
      rules: [
        { pattern: 'app\\.get\\s*\\(', mustExist: true, errorTitle: '`app.get` missing', errorHint: 'GET endpoint register karne ke liye `app.get(...)` use karo.' },
        { pattern: 'res\\.status\\s*\\(\\s*200\\s*\\)', mustExist: true, errorTitle: '`res.status(200)` missing', errorHint: 'Explicit HTTP status code return karo.' },
      ],
      successMessage: 'Express API live! 🚂',
    },
    quickCheck: [{ question: 'New resource create hone par best HTTP status code?', options: ['200', '201 Created', '404'], correctIndex: 1, explanation: 'POST create success ke liye 201 standard hai.' }],
  },
  {
    id: 'ex-2', trackId: 'express-core', order: 2, level: 'Intermediate', title: 'Auth Middleware & next()', subtitle: 'Protected routes ko centralized guard do', xp: 140, durationMin: 8,
    story: 'Har route me token check repeat mat karo — Express middleware `(req, res, next)` banao!',
    concepts: [{ heading: 'Middleware Flow', explanation: 'Valid ho to `next()` call karo, warna `401` return karo!', code: `function auth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: "No token" });\n  next();\n}` }],
    challenge: {
      title: 'Mission: Auth Guard Middleware', prompt: '`auth(req, res, next)` me `401` check aur `next();` call karo.',
      starterCode: `function auth(req, res, next) {\n  // token check + next() lagao\n}`,
      solutionCode: `function auth(req, res, next) {\n  if (!req.headers.authorization) {\n    return res.status(401).json({ error: "Unauthorized" });\n  }\n  next();\n}`,
      hints: ['`res.status(401)` return aur `next();` call karo.'],
      rules: [
        { pattern: '401', mustExist: true, errorTitle: '`401 Unauthorized` missing', errorHint: 'Missing token par `res.status(401)` return karo.' },
        { pattern: 'next\\s*\\(\\s*\\)', mustExist: true, errorTitle: '`next()` missing!', errorHint: 'Agar `next()` nahi call karoge to request forever hang ho jayegi!' },
      ],
      successMessage: 'Middleware secured! 🔐',
    },
    quickCheck: [{ question: 'Middleware me `next()` na call karne par kya hoga?', options: ['Auto pass', 'Client request timeout/hang ho jayegi', 'Server crash'], correctIndex: 1, explanation: 'Response bhejo ya `next()` call karo!' }],
  },
  {
    id: 'ex-3', trackId: 'express-core', order: 3, level: 'Advanced', title: 'Global Error Handler', subtitle: '4-arg `(err, req, res, next)` safety net', xp: 180, durationMin: 10,
    story: 'Production API kabhi stack trace user ko leak nahi karti — central error middleware banao!',
    concepts: [{ heading: '4-Parameter Error Middleware', explanation: 'Express 4 args dekh kar hi ise error handler manta hai.', code: `app.use((err, req, res, next) => {\n  res.status(500).json({ error: "Internal Server Error" });\n});` }],
    challenge: {
      title: 'Mission: Global Error Middleware', prompt: '`app.use((err, req, res, next) => ...)` with `500` JSON response likho.',
      starterCode: `// 4-parameter Express error handler banao`,
      solutionCode: `app.use((err, req, res, next) => {\n  res.status(500).json({ error: "Server error" });\n});`,
      hints: ['Exact 4 args `(err, req, res, next)` zaroori hain!'],
      rules: [
        { pattern: '\\(\\s*err\\s*,\\s*req\\s*,\\s*res\\s*,\\s*next\\s*\\)', mustExist: true, errorTitle: '4 parameters `(err, req, res, next)` missing!', errorHint: 'Express 3 args wale function ko normal middleware samajhta hai!' },
        { pattern: '500', mustExist: true, errorTitle: 'Status `500` missing', errorHint: '`res.status(500).json(...)` return karo.' },
      ],
      successMessage: 'Production-grade error safety! 🛡️',
    },
    quickCheck: [{ question: 'CORS error fix karne ka standard Express package?', options: ['helmet', 'cors', 'bcrypt'], correctIndex: 1, explanation: '`cors` middleware cross-origin headers configure karta hai.' }],
  },
  {
    id: 'ex-4', trackId: 'express-core', order: 4, level: 'Boss', title: 'BOSS: Async Handler + Rate Limiter', subtitle: 'Unhandled Rejection ko destroy karo', xp: 250, durationMin: 12,
    story: '⚔️ BOSS BATTLE: Async route throw karne par app crash ho rahi hai! `try/catch` + `next(err)` lagao.',
    concepts: [{ heading: 'Safe Async Route', explanation: 'Catch karke `next(err)` global handler ko do.', code: `app.get("/orders", async (req, res, next) => {\n  try { res.json(await db.get()); }\n  catch (err) { next(err); }\n});` }],
    challenge: {
      title: 'Boss Fight: Safe Async Endpoint', prompt: '`try/catch` ke andar `next(err)` forward karo.',
      starterCode: `app.get("/data", async (req, res, next) => {\n  const d = await load();\n  res.json(d);\n});`,
      solutionCode: `app.get("/data", async (req, res, next) => {\n  try {\n    const d = await load();\n    res.json(d);\n  } catch (err) {\n    next(err);\n  }\n});`,
      hints: ['`try { ... } catch (err) { next(err); }` wrap karo.'],
      rules: [
        { pattern: 'try\\s*\\{', mustExist: true, errorTitle: '`try` block missing', errorHint: 'Async throw catch karne ke liye `try/catch` lagao.' },
        { pattern: 'next\\s*\\(\\s*err\\s*\\)', mustExist: true, errorTitle: '`next(err)` missing', errorHint: 'Error ko global handler tak bhejne ke liye `next(err)` call karo.' },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 Express Station clear!',
    },
    quickCheck: [{ question: 'Security headers (XSS, Clickjacking) add karne wala Express package?', options: ['helmet', 'morgan', 'nodemon'], correctIndex: 0, explanation: '`app.use(helmet())` essential HTTP security headers lagata hai.' }],
  },

  // DSA
  {
    id: 'dsa-1', trackId: 'dsa-core', order: 1, level: 'Beginner', title: 'Two Pointers Pattern', subtitle: 'O(n²) loops ko O(n) me uda do!', xp: 100, durationMin: 6,
    story: 'DSA Arena me placements ka sabse favourite trick hai Two Pointers (`left`, `right`)!',
    concepts: [{ heading: 'Converging Pointers', explanation: 'Palindrome check ya Sorted Two Sum O(n) time & O(1) space me.', code: `let l = 0, r = arr.length - 1;\nwhile (l < r) { l++; r--; }` }],
    challenge: {
      title: 'Mission: Two-Pointer Loop', prompt: '`while (left < right)` loop likho jisme `left++` aur `right--` ho.',
      starterCode: `function isPalindrome(s) {\n  let left = 0, right = s.length - 1;\n  // while loop likho\n}`,
      solutionCode: `function isPalindrome(s) {\n  let left = 0, right = s.length - 1;\n  while (left < right) {\n    if (s[left] !== s[right]) return false;\n    left++; right--;\n  }\n  return true;\n}`,
      hints: ['`while (left < right)` aur mismatch par `return false;` likho.'],
      rules: [
        { pattern: 'while\\s*\\(\\s*left\\s*<\\s*right\\s*\\)', mustExist: true, errorTitle: '`while (left < right)` missing', errorHint: 'Pointers converge karne tak loop chalao.' },
        { pattern: 'left\\+\\+', mustExist: true, errorTitle: '`left++` missing', errorHint: 'Left pointer aage badhao.' },
        { pattern: 'right--', mustExist: true, errorTitle: '`right--` missing', errorHint: 'Right pointer peeche laao.' },
      ],
      successMessage: 'O(n) time achieved! 🧠',
    },
    quickCheck: [{ question: 'Binary Search ka time complexity?', options: ['O(n)', 'O(log n)', 'O(n log n)'], correctIndex: 1, explanation: 'Har step me search space half hota hai.' }],
  },
  {
    id: 'dsa-2', trackId: 'dsa-core', order: 2, level: 'Intermediate', title: 'HashMap Two Sum (FAANG #1)', subtitle: 'Classic LeetCode #1 in O(n)', xp: 140, durationMin: 8,
    story: 'Complement (`target - num`) ko HashMap/Map me check karo — ek pass me answer!',
    concepts: [{ heading: 'Complement Lookup', explanation: 'Nested loop hata kar O(1) lookup use karo.', code: `const seen = new Map();\nconst need = target - num;\nif (seen.has(need)) return [seen.get(need), i];` }],
    challenge: {
      title: 'Mission: Two Sum with Map', prompt: '`seen = new Map()` aur `target - nums[i]` complement check likho.',
      starterCode: `function twoSum(nums, target) {\n  // Map use karke O(n) solve karo\n}`,
      solutionCode: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}`,
      hints: ['`new Map()` aur `target - nums[i]` check karo.'],
      rules: [
        { pattern: 'new\\s+Map', mustExist: true, errorTitle: '`Map` missing!', errorHint: 'O(1) lookup ke liye `new Map()` use karo.' },
        { pattern: 'target\\s*-', mustExist: true, errorTitle: 'Complement `target - ...` missing', errorHint: '`const need = target - nums[i];` calculate karo.' },
      ],
      successMessage: 'LeetCode #1 crushed! ⚡',
    },
    quickCheck: [{ question: 'Brute force Two Sum ka time complexity kya hota hai?', options: ['O(n)', 'O(n²)', 'O(log n)'], correctIndex: 1, explanation: 'Do nested loops O(n²) lete hain.' }],
  },
  {
    id: 'dsa-3', trackId: 'dsa-core', order: 3, level: 'Advanced', title: 'Sliding Window Technique', subtitle: 'Subarray & substring interview superstar', xp: 180, durationMin: 10,
    story: 'Fixed/variable window expand-shrink karke max sum & longest unique substring solve karo!',
    concepts: [{ heading: 'Sliding Window', explanation: 'Left shrink aur right expand karo O(n) me.', code: `while (sum > k) { sum -= arr[left]; left++; }` }],
    challenge: {
      title: 'Mission: Variable Window', prompt: '`left` aur `right` window loop me `sum -= arr[left]` shrink step add karo.',
      starterCode: `let left = 0, sum = 0;\nfor (let right = 0; right < arr.length; right++) {\n  sum += arr[right];\n}`,
      solutionCode: `let left = 0, sum = 0;\nfor (let right = 0; right < arr.length; right++) {\n  sum += arr[right];\n  while (sum > k) {\n    sum -= arr[left++];\n  }\n}`,
      hints: ['`while (sum > k) { sum -= arr[left++]; }` add karo.'],
      rules: [{ pattern: 'while\\s*\\(\\s*sum\\s*>', mustExist: true, errorTitle: 'Shrink `while (sum > ...)` missing', errorHint: 'Window limit cross hone par `left` shrink karo.' }],
      successMessage: 'Sliding Window unlocked! 🔥',
    },
    quickCheck: [{ question: 'Valid Parentheses check karne ka best data structure?', options: ['Queue', 'Stack (LIFO)', 'Heap'], correctIndex: 1, explanation: 'Last opened bracket sabse pehle close hona chahiye.' }],
  },
  {
    id: 'dsa-4', trackId: 'dsa-core', order: 4, level: 'Boss', title: 'BOSS: Dynamic Programming Memo', subtitle: 'TLE Colossus ko O(n) DP se harao', xp: 260, durationMin: 12,
    story: '⚔️ BOSS BATTLE: Plain Fibonacci recursion O(2ⁿ) TLE de rahi hai! Memoization cache add karo.',
    concepts: [{ heading: 'Top-Down DP', explanation: 'Repeated subproblems cache karo — exponential se linear!', code: `function fib(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);\n  return memo[n];\n}` }],
    challenge: {
      title: 'Boss Fight: Memoized Fibonacci', prompt: '`memo` cache check `if (n in memo) return memo[n]` add karo.',
      starterCode: `function fib(n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}`,
      solutionCode: `function fib(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);\n  return memo[n];\n}`,
      hints: ['`memo = {}` parameter aur `if (n in memo) return memo[n];` add karo.'],
      rules: [
        { pattern: 'memo', mustExist: true, errorTitle: '`memo` cache missing!', errorHint: 'TLE se bachne ke liye computed results `memo` me store karo.' },
        { pattern: 'return\\s+memo\\[', mustExist: true, errorTitle: 'Cache hit return missing', errorHint: '`if (n in memo) return memo[n];` likho.' },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 DSA Arena clear!',
    },
    quickCheck: [{ question: 'Top-K frequent elements ke liye optimal data structure?', options: ['Min/Max Heap (Priority Queue)', 'Linked List', 'Stack'], correctIndex: 0, explanation: 'Heap O(n log k) time me top-k nikal deta hai.' }],
  },

  // Quick 4-quest compact paths for the remaining 7 new worlds (HTML/CSS, Node, Spring Boot, C#, System Design, MongoDB, Docker)
  {
    id: 'hc-1', trackId: 'htmlcss-core', order: 1, level: 'Beginner', title: 'Flexbox Centering', subtitle: 'Div center karne ka modern magic', xp: 100, durationMin: 5,
    story: 'CSS ka sabse famous meme solve karo — 3 lines me perfect centering!',
    concepts: [{ heading: 'Flexbox Center', explanation: '`display: flex` + `justify-content` + `align-items`.', code: `.center { display: flex; justify-content: center; align-items: center; }` }],
    challenge: { title: 'Mission: Center Box', prompt: '`.center` class me `display: flex`, `justify-content: center`, `align-items: center` lagao.', starterCode: `.center {\n  height: 100vh;\n}`, solutionCode: `.center {\n  height: 100vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`, hints: ['Flex + justify-content + align-items teeno add karo.'], rules: [{ pattern: 'display\\s*:\\s*flex', mustExist: true, errorTitle: '`display: flex` missing', errorHint: 'Flex container enable karo.' }, { pattern: 'justify-content\\s*:\\s*center', mustExist: true, errorTitle: '`justify-content: center` missing', errorHint: 'Horizontal center karo.' }], successMessage: 'Perfectly centered! 🌐' },
    quickCheck: [{ question: '2D rows + columns layout ke liye best CSS module?', options: ['CSS Grid', 'float', 'table'], correctIndex: 0, explanation: 'Grid excels at 2D layouts.' }],
  },
  {
    id: 'nd-1', trackId: 'nodejs-core', order: 1, level: 'Beginner', title: 'Non-Blocking fs/promises', subtitle: 'Sync I/O se server mat freeze karo', xp: 100, durationMin: 6,
    story: 'Node.js single-threaded event loop par chalta hai — hamesha async `fs/promises` use karo!',
    concepts: [{ heading: 'Async File Read', explanation: '`readFileSync` poora server block kar deta hai.', code: `const data = await fs.readFile("a.txt", "utf8");` }],
    challenge: { title: 'Mission: Async File Read', prompt: '`readFileSync` ko `await fs.readFile` me badlo.', starterCode: `const data = fs.readFileSync("data.json", "utf8");`, solutionCode: `const data = await fs.readFile("data.json", "utf8");`, hints: ['`readFileSync` hata kar `await fs.readFile` likho.'], rules: [{ pattern: 'readFileSync', mustExist: false, errorTitle: '`readFileSync` blocking hai!', errorHint: 'Async `await fs.readFile` use karo.' }, { pattern: 'await\\s+fs\\.readFile', mustExist: true, errorTitle: '`await fs.readFile` missing', errorHint: 'Non-blocking read lagao.' }], successMessage: 'Non-blocking Node hero! 🟢' },
    quickCheck: [{ question: 'Large 2GB file memory crash bina kaise serve karein?', options: ['fs.readFileSync', 'Streams (pipe)', 'JSON.parse'], correctIndex: 1, explanation: 'Streams chunk-by-chunk data bhejte hain.' }],
  },
  {
    id: 'sb-1', trackId: 'springboot-core', order: 1, level: 'Beginner', title: '@RestController API', subtitle: 'Enterprise Java microservices start', xp: 100, durationMin: 6,
    story: 'Spring Boot ke annotations se minute me production REST API ready hoti hai!',
    concepts: [{ heading: '@RestController', explanation: 'Controller + ResponseBody combined.', code: `@RestController\npublic class PingController {\n  @GetMapping("/ping") public String ping() { return "ok"; }\n}` }],
    challenge: { title: 'Mission: Spring Ping Controller', prompt: '`@RestController` aur `@GetMapping("/ping")` add karo.', starterCode: `public class PingController {\n  public String ping() { return "pong"; }\n}`, solutionCode: `@RestController\npublic class PingController {\n  @GetMapping("/ping")\n  public String ping() { return "pong"; }\n}`, hints: ['Class par `@RestController` aur method par `@GetMapping("/ping")` lagao.'], rules: [{ pattern: '@RestController', mustExist: true, errorTitle: '`@RestController` missing', errorHint: 'REST endpoint class annotate karo.' }, { pattern: '@GetMapping', mustExist: true, errorTitle: '`@GetMapping` missing', errorHint: 'HTTP GET path map karo.' }], successMessage: 'Spring Boot live! 🍃' },
    quickCheck: [{ question: 'Field `@Autowired` ke bajay recommended DI?', options: ['Constructor injection', 'Static global', 'Reflection'], correctIndex: 0, explanation: 'Constructor injection makes unit testing effortless.' }],
  },
  {
    id: 'cs-1', trackId: 'csharp-core', order: 1, level: 'Beginner', title: 'LINQ Queries in C#', subtitle: 'SQL-like magic on collections', xp: 100, durationMin: 6,
    story: 'C# .NET aur Unity games me LINQ clean aur expressive data pipelines deta hai!',
    concepts: [{ heading: 'Where & Select', explanation: 'Filter and project fluently.', code: `var names = users.Where(u => u.Active).Select(u => u.Name).ToList();` }],
    challenge: { title: 'Mission: LINQ Filter', prompt: '`users.Where(...).Select(...).ToList()` likho.', starterCode: `var names = users;`, solutionCode: `var names = users.Where(u => u.Active).Select(u => u.Name).ToList();`, hints: ['`.Where(u => u.Active).Select(u => u.Name).ToList()` likho.'], rules: [{ pattern: '\\.Where\\s*\\(', mustExist: true, errorTitle: '`.Where()` missing', errorHint: 'LINQ filter method lagao.' }, { pattern: '\\.Select\\s*\\(', mustExist: true, errorTitle: '`.Select()` missing', errorHint: 'LINQ map method lagao.' }], successMessage: 'C# LINQ pro! 💜' },
    quickCheck: [{ question: 'C# async method ka standard return type?', options: ['Promise', 'Task / Task<T>', 'Future'], correctIndex: 1, explanation: 'C# uses `Task<T>` with `async/await`.' }],
  },
  {
    id: 'sd-1', trackId: 'sysdesign-core', order: 1, level: 'Boss', title: 'Cache-Aside Pattern (Redis)', subtitle: '100K RPS traffic spike handle karo', xp: 200, durationMin: 8,
    story: 'System Design interviews me DB overload rokne ka #1 weapon: Redis Cache-Aside!',
    concepts: [{ heading: 'Read-Through / Cache-Aside', explanation: 'Pehle Redis check karo → Miss ho to DB se lao → TTL ke sath cache set karo.', code: `const hit = await redis.get(key);\nif (hit) return hit;\nconst data = await db.find(key);\nawait redis.set(key, data, { EX: 60 });` }],
    challenge: { title: 'Mission: Cache-Aside Logic', prompt: '`redis.get`, DB fallback aur `redis.set` with TTL likho.', starterCode: `async function getUser(key) {\n  return await db.find(key);\n}`, solutionCode: `async function getUser(key) {\n  const hit = await redis.get(key);\n  if (hit) return hit;\n  const data = await db.find(key);\n  await redis.set(key, data, { EX: 60 });\n  return data;\n}`, hints: ['Check `redis.get`, fallback `db.find`, save `redis.set`.'], rules: [{ pattern: 'redis\\.get', mustExist: true, errorTitle: '`redis.get` check missing', errorHint: 'DB hit karne se pehle cache check karo!' }, { pattern: 'redis\\.set', mustExist: true, errorTitle: '`redis.set` missing', errorHint: 'Cache miss ke baad result Redis me store karo.' }], successMessage: 'System scales to millions! 🏗️' },
    quickCheck: [{ question: 'API abuse/DDoS rokne ke liye gateway pattern?', options: ['Rate Limiting (Token Bucket)', 'Extra RAM', 'SQL JOIN'], correctIndex: 0, explanation: 'Rate limiters protect APIs from burst overload.' }],
  },
  {
    id: 'mg-1', trackId: 'mongodb-core', order: 1, level: 'Beginner', title: 'Find & Index Optimization', subtitle: 'NoSQL queries lightning fast banao', xp: 100, durationMin: 6,
    story: 'MongoDB me index ke bina query poora collection scan (`COLLSCAN`) karti hai!',
    concepts: [{ heading: 'createIndex', explanation: 'Frequently queried fields par index banao.', code: `db.users.createIndex({ email: 1 }, { unique: true });` }],
    challenge: { title: 'Mission: Unique Email Index', prompt: '`db.users.createIndex({ email: 1 }, { unique: true })` likho.', starterCode: `// unique index on email banao`, solutionCode: `db.users.createIndex({ email: 1 }, { unique: true });`, hints: ['`createIndex({ email: 1 }, { unique: true })` use karo.'], rules: [{ pattern: 'createIndex', mustExist: true, errorTitle: '`createIndex` missing', errorHint: 'Index banane ke liye `createIndex` call karo.' }, { pattern: 'unique', mustExist: true, errorTitle: '`unique: true` missing', errorHint: 'Duplicate emails rokne ke liye `unique: true` lagao.' }], successMessage: 'Fast indexed MongoDB! 🌿' },
    quickCheck: [{ question: 'MongoDB me complex analytics ke liye feature?', options: ['Aggregation Pipeline', 'SELECT *', 'Triggers'], correctIndex: 0, explanation: '`$match`, `$group`, `$sort` stages super fast run hote hain.' }],
  },
  {
    id: 'dk-1', trackId: 'docker-core', order: 1, level: 'Beginner', title: 'Production Dockerfile Basics', subtitle: 'Small secure Node/App container banao', xp: 100, durationMin: 6,
    story: '"Mere laptop par chal raha hai" khatam! Docker se har server par identical environment ship karo.',
    concepts: [{ heading: 'Slim Base + Non-Root', explanation: 'Alpine/slim image aur `npm ci` deterministic builds dete hain.', code: `FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD ["npm", "start"]` }],
    challenge: { title: 'Mission: Build Clean Dockerfile', prompt: '`FROM node:20-alpine`, `WORKDIR /app`, `COPY`, aur `CMD` likho.', starterCode: `FROM node:20`, solutionCode: `FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD ["npm", "start"]`, hints: ['`FROM node:20-alpine`, `WORKDIR /app`, aur `CMD` add karo.'], rules: [{ pattern: 'WORKDIR', mustExist: true, errorTitle: '`WORKDIR` missing', errorHint: 'Container working folder `WORKDIR /app` set karo.' }, { pattern: 'CMD', mustExist: true, errorTitle: '`CMD` missing', errorHint: 'Container startup command `CMD [...]` do.' }], successMessage: 'Container ready to ship! 🐳' },
    quickCheck: [{ question: 'Docker image size 80% kam karne ka best practice?', options: ['Multi-stage build + alpine base', 'Add more files', 'Disable cache'], correctIndex: 0, explanation: 'Build deps final runtime image me copy nahi hoti.' }],
  },
];
