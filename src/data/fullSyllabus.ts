import type { LanguageId, UiLanguage } from '../types';

export interface SyllabusStage {
  level: '1. Absolute Basics' | '2. Core & Intermediate' | '3. Advanced Mastery' | '4. Production & Interview';
  topics: string[];
  enSummary: string;
  hiSummary: string;
}

const DEFAULT_SYLLABUS = (name: string): SyllabusStage[] => [
  {
    level: '1. Absolute Basics',
    topics: [`${name} setup & Hello World`, 'Variables, Data Types & Operators', 'Conditions (if/else/switch)', 'Loops (for/while) & Functions'],
    enSummary: `Build rock-solid foundations in ${name} syntax, types, control flow, and reusable functions.`,
    hiSummary: `${name} ke syntax, data types, conditions, loops aur functions ka solid base banao.`,
  },
  {
    level: '2. Core & Intermediate',
    topics: ['Collections (Arrays/Lists/Maps/Sets)', 'OOP / Modules & Structuring Code', 'Error & Null Handling', 'File I/O & Async Basics'],
    enSummary: `Organize real programs cleanly using data structures, modularity, and safe error handling in ${name}.`,
    hiSummary: `Collections, modular code, null/error safety aur async fundamentals master karo.`,
  },
  {
    level: '3. Advanced Mastery',
    topics: ['Concurrency / Async Streams', 'Generics & Reusable Abstractions', 'Performance & Memory Profiling', 'Design Patterns & Architecture'],
    enSummary: `Write scalable, high-performance ${name} systems using advanced language features and patterns.`,
    hiSummary: `Concurrency, generics, memory optimization aur clean design patterns seekho.`,
  },
  {
    level: '4. Production & Interview',
    topics: ['Unit & Integration Testing', 'Security Best Practices', 'CI/CD & Cloud Deployment', 'Top 25 Interview Scenarios'],
    enSummary: `Ship tested, secure, production-ready ${name} apps and ace senior technical interviews.`,
    hiSummary: `Testing, security, CI/CD deployment aur company-level interview questions clear karo.`,
  },
];

const CUSTOM_SYLLABUS: Partial<Record<LanguageId, SyllabusStage[]>> = {
  android: [
    {
      level: '1. Absolute Basics',
      topics: ['Kotlin Hello World & main()', 'val vs var & All Data Types', 'Null Safety (?, ?:, let)', 'if/else, when, Loops & Functions', 'Collections (List, Set, Map)'],
      enSummary: 'Start from zero in Kotlin: syntax, strict null safety, control flow, functions, and immutable collections.',
      hiSummary: 'Kotlin zero se start: val/var, null safety, when/loops, functions aur immutable collections.',
    },
    {
      level: '2. Core & Intermediate',
      topics: ['OOP, Data Classes & Sealed Classes', 'Extension & Scope Functions (let/apply/also/run)', 'Lambdas & Higher-Order Functions', 'Jetpack Compose UI, Row/Column/Box & Modifiers', 'State, remember, rememberSaveable & LazyColumn'],
      enSummary: 'Build modern declarative Android screens with Jetpack Compose and expressive Kotlin OOP/functional features.',
      hiSummary: 'Data/Sealed classes, Scope functions aur Jetpack Compose UI, State & LazyColumn master karo.',
    },
    {
      level: '3. Advanced Mastery',
      topics: ['Coroutines, Dispatchers & Kotlin Flow', 'Retrofit APIs, @GET/@POST/@Path & Interceptors', 'OkHttp Timeouts & Token Refresh Authenticator', 'MVC vs MVP vs MVVM & StateFlow/Channel', 'Hilt DI, Room Offline-First SSOT & Navigation Compose'],
      enSummary: 'Connect resilient REST/Firebase backends using Coroutines, Retrofit, MVVM, Hilt DI, and offline-first caching.',
      hiSummary: 'Coroutines/Flow, Retrofit, Interceptors, MVC vs MVP vs MVVM, Hilt DI aur Offline-First architecture.',
    },
    {
      level: '4. Production & Interview',
      topics: ['Firebase Auth, Firestore callbackFlow & Security Rules', 'ViewModel Unit Tests (runTest & FakeRepo)', 'Compose Performance (derivedStateOf, Stability)', 'R8/ProGuard, API Key Security & Play Store Release'],
      enSummary: 'Test, secure, optimize, and publish production-ready Android apps to the Google Play Store.',
      hiSummary: 'Firebase Security Rules, JVM unit tests, Compose optimization aur Play Store launch readiness.',
    },
  ],
  'compose-ui': [
    {
      level: '1. Absolute Basics',
      topics: ['@Composable functions & Previews', 'Text, Image, Icon & Button', 'Row, Column, Box & Spacer', 'Modifier order (padding/background/clickable)'],
      enSummary: 'Understand declarative UI thinking and build crisp basic screens with core Compose layout primitives.',
      hiSummary: 'Declarative UI, Row/Column/Box aur Modifier order basics clearly samjho.',
    },
    {
      level: '2. Core & Intermediate',
      topics: ['State, remember & rememberSaveable', 'State Hoisting & Unidirectional Data Flow', 'OutlinedTextField, Forms & Validation', 'LazyColumn/LazyRow with stable keys'],
      enSummary: 'Manage interactive screen state cleanly and render smooth dynamic lists.',
      hiSummary: 'State hoisting, forms validation aur smooth 60 FPS LazyColumn lists.',
    },
    {
      level: '3. Advanced Mastery',
      topics: ['Side Effects (LaunchedEffect, DisposableEffect)', 'Material 3 Scaffold, TopAppBar & BottomSheet', 'Navigation Compose (NavHost, Arguments, Deep Links)', 'Animations (AnimatedVisibility, animate*AsState)'],
      enSummary: 'Handle lifecycle side-effects, multi-screen navigation, and silky motion design.',
      hiSummary: 'Side effects, Material 3 Scaffold, Navigation Compose aur smooth animations.',
    },
    {
      level: '4. Production & Interview',
      topics: ['derivedStateOf & @Immutable stability', 'Recomposition debugging (Layout Inspector)', 'Adaptive layouts (Phone, Tablet, Foldable)', 'UI Testing with ComposeTestRule'],
      enSummary: 'Eliminate jank, pass adaptive UI checks, and ship automated Compose UI tests.',
      hiSummary: 'Recomposition optimization, responsive tablet/foldable layouts aur Compose UI testing.',
    },
  ],
  xml: [
    {
      level: '1. Absolute Basics',
      topics: ['XML tags, dp vs sp units', 'TextView, EditText, ImageView & Button', 'LinearLayout & FrameLayout basics', 'colors.xml, strings.xml & themes.xml'],
      enSummary: 'Learn classic Android XML syntax, density-independent units, and resource management.',
      hiSummary: 'XML tags, dp/sp, basic widgets aur colors/strings resources.',
    },
    {
      level: '2. Core & Intermediate',
      topics: ['ConstraintLayout (chains, guidelines, 0dp)', 'ViewBinding (no findViewById)', 'Styles, Drawables & Shapes', 'Dark Mode (values-night) resources'],
      enSummary: 'Build flat, responsive, null-safe XML layouts with modern ConstraintLayout and ViewBinding.',
      hiSummary: 'Flat ConstraintLayout, ViewBinding aur Material drawables/dark mode.',
    },
    {
      level: '3. Advanced Mastery',
      topics: ['RecyclerView, ViewHolder & ListAdapter', 'DiffUtil for zero-lag partial updates', 'Fragments, Navigation Component & SafeArgs', 'MotionLayout transitions'],
      enSummary: 'Deliver smooth list scrolling, multi-fragment navigation, and rich XML animations.',
      hiSummary: 'RecyclerView + DiffUtil, SafeArgs navigation aur MotionLayout.',
    },
    {
      level: '4. Production & Interview',
      topics: ['Avoiding nested measure/layout passes', 'ViewStub & <include>/<merge> optimization', 'Accessibility (contentDescription, touch targets)', 'XML → Jetpack Compose incremental migration'],
      enSummary: 'Optimize legacy XML apps and migrate incrementally to Jetpack Compose.',
      hiSummary: 'Layout performance optimization aur XML se Compose gradual migration.',
    },
  ],
  'firebase-lib': [
    {
      level: '1. Absolute Basics',
      topics: ['Firebase Console & google-services.json', 'Firebase Auth (Email, Google, Anonymous)', 'Firestore Collections, Documents & CRUD', 'Default constructors for Kotlin data classes'],
      enSummary: 'Connect your app to Firebase, authenticate users, and perform core Firestore CRUD.',
      hiSummary: 'Firebase setup, Auth login/signup aur Firestore basic CRUD operations.',
    },
    {
      level: '2. Core & Intermediate',
      topics: ['Queries (whereEqualTo, orderBy, limit)', 'Composite Indexes', 'Real-time Snapshot Listeners', 'Cloud Storage image/file uploads'],
      enSummary: 'Query efficiently, stream live updates, and store user media safely.',
      hiSummary: 'Fast queries, composite indexes, live updates aur file storage.',
    },
    {
      level: '3. Advanced Mastery',
      topics: ['callbackFlow + awaitClose leak prevention', 'Atomic Transactions & Batched Writes', 'Offline Persistence & Sync Conflict handling', 'Firebase Cloud Messaging (Push Notifications)'],
      enSummary: 'Build race-condition-free, offline-capable real-time apps with push notifications.',
      hiSummary: 'callbackFlow, atomic transactions, offline mode aur push notifications.',
    },
    {
      level: '4. Production & Interview',
      topics: ['Strict UID-based Firestore Security Rules', 'App Check & Abuse Protection', 'Cost Optimization (avoid unbounded reads)', 'Cloud Functions for trusted server logic'],
      enSummary: 'Lock down production databases, control billing, and offload sensitive writes to Cloud Functions.',
      hiSummary: 'Security Rules, billing optimization, App Check aur Cloud Functions.',
    },
  ],
  dsa: [
    {
      level: '1. Absolute Basics',
      topics: ['Big-O Time & Space Complexity', 'Arrays, Strings & Prefix Sums', 'Basic Math & Bit Manipulation', 'Recursion Base Cases & Call Stack'],
      enSummary: 'Measure algorithm efficiency and master foundational arrays, strings, and recursion.',
      hiSummary: 'Big-O analysis, Arrays/Strings, Prefix Sum aur Recursion fundamentals.',
    },
    {
      level: '2. Core & Intermediate',
      topics: ['Two Pointers & Sliding Window', 'HashMaps & HashSets (O(1) Lookup)', 'Stacks, Queues & Monotonic Stack', 'Binary Search (classic & on answer)'],
      enSummary: 'Solve 70% of coding interview questions with core O(n)/O(log n) patterns.',
      hiSummary: 'Two Pointers, Sliding Window, HashMap, Stack/Queue aur Binary Search.',
    },
    {
      level: '3. Advanced Mastery',
      topics: ['Linked Lists (fast/slow pointers, reverse)', 'Binary Trees, BST & Traversals (DFS/BFS)', 'Heaps / Priority Queues (Top-K)', 'Graphs (BFS, DFS, Dijkstra, Topological Sort)'],
      enSummary: 'Conquer non-linear data structures and shortest-path/scheduling graph problems.',
      hiSummary: 'Linked Lists, Trees/BST, Heaps aur Graphs (BFS/DFS/Dijkstra).',
    },
    {
      level: '4. Production & Interview',
      topics: ['Dynamic Programming (Memoization → Tabulation)', 'Backtracking (Subsets, Permutations, N-Queens)', 'Tries & Union-Find (DSU)', 'Company-wise Timed Mock Sheets'],
      enSummary: 'Master optimization DP, backtracking, and timed FAANG-level mock problem solving.',
      hiSummary: 'DP, Backtracking, Trie/DSU aur company-level timed interview practice.',
    },
  ],
};

export function getFullSyllabus(langId: LanguageId, name: string, uiLang?: UiLanguage) {
  const stages = CUSTOM_SYLLABUS[langId] ?? DEFAULT_SYLLABUS(name);
  const useEnglish = uiLang === 'en';
  return stages.map((s) => ({
    level: s.level,
    topics: s.topics,
    summary: useEnglish ? s.enSummary : s.hiSummary,
  }));
}
