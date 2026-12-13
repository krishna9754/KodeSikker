import type { LanguageOption, Quest, Track } from '../types';

export const UI_AND_ANDROID_STACKS: LanguageOption[] = [
  { id: 'compose-ui', name: 'Jetpack Compose', shortName: 'Compose', category: 'Mobile', tagline: 'Modern declarative Android UI, State, Animations & Material 3', icon: '🎨', hex: '#00e5a0', badge: 'Android UI', fileExt: 'kt', trackIds: ['compose'] },
  { id: 'xml', name: 'Android XML Layouts', shortName: 'XML', category: 'Mobile', tagline: 'ConstraintLayout, RecyclerView, ViewBinding & Material XML', icon: '📄', hex: '#f59e0b', badge: 'Classic UI', fileExt: 'xml', trackIds: ['xml-core'] },
  { id: 'retrofit-lib', name: 'Retrofit & OkHttp', shortName: 'Retrofit', category: 'Mobile', tagline: 'REST APIs, Interceptors, Token Refresh & Safe Error Wrappers', icon: '🌐', hex: '#00d2ff', badge: 'Networking', fileExt: 'kt', trackIds: ['retrofit'] },
  { id: 'firebase-lib', name: 'Firebase (Auth & DB)', shortName: 'Firebase', category: 'Data & Cloud', tagline: 'Auth, Cloud Firestore, callbackFlow, Storage & Security Rules', icon: '🔥', hex: '#fb923c', badge: 'BaaS Cloud', fileExt: 'kt', trackIds: ['firebase-core'] },
  { id: 'mvvm-lib', name: 'MVVM / Clean Arch', shortName: 'MVVM', category: 'CS & Core', tagline: 'MVC vs MVP vs MVVM, StateFlow, Hilt DI & Unit Tests', icon: '🏛️', hex: '#ffb800', badge: 'Architecture', fileExt: 'kt', trackIds: ['architecture'] },
  { id: 'tailwind', name: 'Tailwind CSS', shortName: 'Tailwind', category: 'Frontend', tagline: 'Utility-first responsive layouts, Flex/Grid, Dark Mode & UI', icon: '🌊', hex: '#38bdf8', badge: 'Web UI', fileExt: 'html', trackIds: ['tailwind-core'] },
];

export const UI_AND_ANDROID_TRACKS: Track[] = [
  { id: 'xml-core', name: 'Android XML Forge', tagline: 'ConstraintLayout, RecyclerView, ViewBinding & Styles', color: 'amber', hex: '#f59e0b', icon: '📄', bossName: 'Nested-Layout Lag', totalQuests: 3 },
  { id: 'tailwind-core', name: 'Tailwind Studio', tagline: 'Responsive utility classes, Flexbox, Grid & Dark mode', color: 'sky', hex: '#38bdf8', icon: '🌊', bossName: 'Spaghetti-CSS Beast', totalQuests: 3 },
  { id: 'firebase-core', name: 'Firebase Citadel', tagline: 'Auth, Cloud Firestore, callbackFlow & Security Rules', color: 'orange', hex: '#fb923c', icon: '🔥', bossName: 'Open-Rules Breach', totalQuests: 3 },
];

export const UI_AND_ANDROID_QUESTS: Quest[] = [
  // XML
  {
    id: 'xml-1', trackId: 'xml-core', order: 1, level: 'Beginner',
    title: 'ConstraintLayout Flat Hierarchy',
    subtitle: 'Nested LinearLayout lag hatao — 1 flat layout me UI banao',
    xp: 100, durationMin: 6,
    story: 'Legacy aur banking Android apps me aaj bhi XML ConstraintLayout use hota hai — flat hierarchy = fast rendering!',
    concepts: [{
      heading: 'ConstraintLayout Constraints',
      explanation: 'Har view ke horizontal (`Start`/`End`) aur vertical (`Top`/`Bottom`) constraints parent ya sibling se attach karo.',
      code: `<androidx.constraintlayout.widget.ConstraintLayout\n    android:layout_width="match_parent"\n    android:layout_height="wrap_content">\n    <TextView\n        android:id="@+id/title"\n        app:layout_constraintTop_toTopOf="parent"\n        app:layout_constraintStart_toStartOf="parent" />\n</androidx.constraintlayout.widget.ConstraintLayout>`,
      proTip: 'Performance interview tip: "ConstraintLayout avoids deep nested measure/layout passes."',
    }],
    challenge: {
      title: 'Mission: Pin TextView with Constraints',
      prompt: '`ConstraintLayout` ke andar `TextView` par `app:layout_constraintTop_toTopOf="parent"` lagao.',
      starterCode: `<androidx.constraintlayout.widget.ConstraintLayout>\n    <TextView android:id="@+id/title" />\n</androidx.constraintlayout.widget.ConstraintLayout>`,
      solutionCode: `<androidx.constraintlayout.widget.ConstraintLayout>\n    <TextView\n        android:id="@+id/title"\n        app:layout_constraintTop_toTopOf="parent"\n        app:layout_constraintStart_toStartOf="parent" />\n</androidx.constraintlayout.widget.ConstraintLayout>`,
      hints: ['`app:layout_constraintTop_toTopOf="parent"` add karo.'],
      rules: [
        { pattern: 'ConstraintLayout', mustExist: true, errorTitle: '`ConstraintLayout` missing', errorHint: 'Flat XML hierarchy ke liye `ConstraintLayout` use karo.' },
        { pattern: 'layout_constraintTop_toTopOf', mustExist: true, errorTitle: 'Top constraint missing', errorHint: 'Vertical anchor `app:layout_constraintTop_toTopOf="parent"` add karo.' },
      ],
      successMessage: 'Clean flat XML layout! 📄',
    },
    quickCheck: [{ question: '`match_parent` ke bajay `ConstraintLayout` me constraint-fit width ke liye kya use karte hain?', options: ['0dp (MATCH_CONSTRAINT)', '100px', 'fill_parent'], correctIndex: 0, explanation: '`0dp` constraints ke beech view ko cleanly stretch karta hai.' }],
  },
  {
    id: 'xml-2', trackId: 'xml-core', order: 2, level: 'Intermediate',
    title: 'ViewBinding (Zero findViewById Crashes!)',
    subtitle: 'Type-safe, null-safe XML view access',
    xp: 130, durationMin: 7,
    story: '`findViewById` galat ID ya cast par runtime crash deta hai — `ViewBinding` compile-time safety deta hai!',
    concepts: [{
      heading: 'ActivityMainBinding Setup',
      explanation: '`binding = ActivityMainBinding.inflate(layoutInflater)` se safe view references milte hain.',
      code: `private lateinit var binding: ActivityMainBinding\noverride fun onCreate(savedInstanceState: Bundle?) {\n    super.onCreate(savedInstanceState)\n    binding = ActivityMainBinding.inflate(layoutInflater)\n    setContentView(binding.root)\n    binding.title.text = "Kode Sikker"\n}`,
    }],
    challenge: {
      title: 'Mission: Wire ViewBinding',
      prompt: '`ActivityMainBinding.inflate(layoutInflater)` aur `setContentView(binding.root)` likho.',
      starterCode: `setContentView(R.layout.activity_main) // findViewById risk`,
      solutionCode: `val binding = ActivityMainBinding.inflate(layoutInflater)\nsetContentView(binding.root)`,
      hints: ['`ActivityMainBinding.inflate(layoutInflater)` aur `binding.root` use karo.'],
      rules: [
        { pattern: 'inflate\\s*\\(\\s*layoutInflater\\s*\\)', mustExist: true, errorTitle: '`inflate(layoutInflater)` missing', errorHint: 'Generated binding class inflate karo.' },
        { pattern: 'binding\\.root', mustExist: true, errorTitle: '`binding.root` missing', errorHint: '`setContentView(binding.root)` pass karo.' },
      ],
      successMessage: 'Zero null view crashes! 🛡️',
    },
    quickCheck: [{ question: 'Fragment me ViewBinding reference kab null karna zaroori hai?', options: ['onDestroyView()', 'onCreate()', 'Kabhi nahi'], correctIndex: 0, explanation: 'Memory leak rokne ke liye `onDestroyView()` me `_binding = null` set karte hain.' }],
  },
  {
    id: 'xml-3', trackId: 'xml-core', order: 3, level: 'Advanced',
    title: 'RecyclerView + DiffUtil (ListAdapter)',
    subtitle: 'Smooth scrolling lists bina notifyDataSetChanged lag ke',
    xp: 160, durationMin: 8,
    story: '`notifyDataSetChanged()` poori list redraw karta hai! `ListAdapter` + `DiffUtil` sirf changed row animate karta hai.',
    concepts: [{
      heading: 'DiffUtil ItemCallback',
      explanation: '`areItemsTheSame` ID compare karta hai aur `areContentsTheSame` data equality.',
      code: `class UserDiff : DiffUtil.ItemCallback<User>() {\n    override fun areItemsTheSame(a: User, b: User) = a.id == b.id\n    override fun areContentsTheSame(a: User, b: User) = a == b\n}`,
    }],
    challenge: {
      title: 'Mission: Write DiffUtil Callback',
      prompt: '`areItemsTheSame` aur `areContentsTheSame` implement karo.',
      starterCode: `class UserDiff : DiffUtil.ItemCallback<User>() {\n    // dono methods override karo\n}`,
      solutionCode: `class UserDiff : DiffUtil.ItemCallback<User>() {\n    override fun areItemsTheSame(a: User, b: User) = a.id == b.id\n    override fun areContentsTheSame(a: User, b: User) = a == b\n}`,
      hints: ['`areItemsTheSame` me ID aur `areContentsTheSame` me `a == b` compare karo.'],
      rules: [
        { pattern: 'areItemsTheSame', mustExist: true, errorTitle: '`areItemsTheSame` missing', errorHint: 'Unique ID check override karo.' },
        { pattern: 'areContentsTheSame', mustExist: true, errorTitle: '`areContentsTheSame` missing', errorHint: 'Content equality check override karo.' },
      ],
      successMessage: 'XML RecyclerView mastered! ⚡',
    },
    quickCheck: [{ question: 'Large XML list me `notifyDataSetChanged()` kyu avoid karte hain?', options: ['Slow + animations break ho jati hain', 'Crash hota hai', 'Deprecated syntax'], correctIndex: 0, explanation: 'Use `DiffUtil` / `ListAdapter` for smooth partial updates.' }],
  },

  // TAILWIND CSS
  {
    id: 'tw-1', trackId: 'tailwind-core', order: 1, level: 'Beginner',
    title: 'Responsive Flex & Grid Utilities',
    subtitle: 'Mobile-first classes: flex, grid, md:, lg:',
    xp: 100, durationMin: 6,
    story: 'Tailwind CSS se alag CSS file likhe bina lightning-fast responsive UI banao!',
    concepts: [{
      heading: 'Mobile-First Breakpoints',
      explanation: 'Default class phone ke liye hoti hai; `md:` tablet aur `lg:` desktop par apply hoti hai.',
      code: `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">\n  <div class="p-4 rounded-xl bg-slate-900">Card</div>\n</div>`,
    }],
    challenge: {
      title: 'Mission: Responsive Card Grid',
      prompt: '`grid-cols-1` aur `md:grid-cols-3` classes ke sath responsive grid div likho.',
      starterCode: `<div class="grid">Card Grid</div>`,
      solutionCode: `<div class="grid grid-cols-1 md:grid-cols-3 gap-4">Card Grid</div>`,
      hints: ['`grid-cols-1 md:grid-cols-3 gap-4` classes add karo.'],
      rules: [
        { pattern: 'grid-cols-1', mustExist: true, errorTitle: '`grid-cols-1` missing', errorHint: 'Mobile default 1 column rakho.' },
        { pattern: 'md:grid-cols-', mustExist: true, errorTitle: 'Tablet breakpoint `md:grid-cols-...` missing', errorHint: 'Bigger screen ke liye responsive columns add karo.' },
      ],
      successMessage: 'Responsive Tailwind UI ready! 🌊',
    },
    quickCheck: [{ question: 'Tailwind `md:` prefix kis screen width se active hota hai?', options: ['768px and above', '320px', '1920px'], correctIndex: 0, explanation: 'Tailwind mobile-first `min-width: 768px` use karta hai.' }],
  },
  {
    id: 'tw-2', trackId: 'tailwind-core', order: 2, level: 'Intermediate',
    title: 'Clean Card UI & Spacing System',
    subtitle: 'rounded-2xl, border, hover states & transitions',
    xp: 130, durationMin: 6,
    story: 'Modern SaaS dashboards ka secret: consistent spacing scale (`p-4`, `p-6`, `gap-4`) aur subtle border contrast!',
    concepts: [{
      heading: 'Polished Interactive Card',
      explanation: '`hover:border-cyan-400 transition` instant tactile feel deta hai.',
      code: `<button class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 transition text-white font-bold">Play</button>`,
    }],
    challenge: {
      title: 'Mission: Style Interactive Button',
      prompt: '`rounded-xl`, `hover:`, aur `transition` utility classes use karo.',
      starterCode: `<button class="px-4 py-2 bg-violet-600">Start</button>`,
      solutionCode: `<button class="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 transition text-white">Start</button>`,
      hints: ['`rounded-xl hover:bg-violet-500 transition` add karo.'],
      rules: [
        { pattern: 'rounded-', mustExist: true, errorTitle: '`rounded-*` missing', errorHint: 'Smooth corners add karo.' },
        { pattern: 'hover:', mustExist: true, errorTitle: '`hover:` state missing', errorHint: 'Interactive hover feedback add karo.' },
      ],
      successMessage: 'UI polish level up! ✨',
    },
    quickCheck: [{ question: 'Text overflow cut karke `...` dikhane ki Tailwind class?', options: ['truncate', 'hidden', 'overflow-auto'], correctIndex: 0, explanation: '`truncate` single-line ellipsis apply karta hai.' }],
  },
  {
    id: 'tw-3', trackId: 'tailwind-core', order: 3, level: 'Advanced',
    title: 'Responsive Navbar & Overflow Safety',
    subtitle: 'Kisi bhi screen par kuch na fate!',
    xp: 150, durationMin: 7,
    story: 'Flex children par `min-w-0` lagana aur `overflow-x-auto` dena mobile overflow bugs ko forever khatam karta hai!',
    concepts: [{
      heading: 'Zero-Overflow Flex Pattern',
      explanation: 'Always add `min-w-0` on flex children holding long text or code.',
      code: `<div class="flex items-center gap-3 min-w-0">\n  <span class="truncate">Very long title...</span>\n</div>`,
    }],
    challenge: {
      title: 'Mission: Fix Flex Overflow',
      prompt: 'Parent par `min-w-0` aur text par `truncate` lagao.',
      starterCode: `<div class="flex items-center gap-2">\n  <span>Long User Title</span>\n</div>`,
      solutionCode: `<div class="flex items-center gap-2 min-w-0">\n  <span class="truncate">Long User Title</span>\n</div>`,
      hints: ['`min-w-0` aur `truncate` add karo.'],
      rules: [
        { pattern: 'min-w-0', mustExist: true, errorTitle: '`min-w-0` missing', errorHint: 'Flex child shrinking allow karne ke liye `min-w-0` zaroori hai.' },
        { pattern: 'truncate', mustExist: true, errorTitle: '`truncate` missing', errorHint: 'Long text overflow rokne ke liye `truncate` lagao.' },
      ],
      successMessage: 'Bulletproof responsive layouts! 📱',
    },
    quickCheck: [{ question: 'Flexbox me `truncate` kyu fail ho jata hai bina `min-w-0` ke?', options: ['Flex items ka default min-width: auto hota hai', 'Tailwind bug', 'Wrong font'], correctIndex: 0, explanation: '`min-w-0` allow karta hai flex child ko shrink hone ke liye.' }],
  },

  // FIREBASE
  {
    id: 'fb-1', trackId: 'firebase-core', order: 1, level: 'Beginner',
    title: 'Firebase Auth Sign-In & Current User',
    subtitle: 'Email/Google/Anonymous Auth in minutes',
    xp: 110, durationMin: 6,
    story: 'Backend auth server banaye bina secure login system — Firebase Auth Kotlin Coroutines (`await()`) ke sath super clean hai!',
    concepts: [{
      heading: 'Firebase Auth with Coroutines',
      explanation: '`kotlinx-coroutines-play-services` add karke `.await()` use karo.',
      code: `val result = FirebaseAuth.getInstance()\n    .signInWithEmailAndPassword(email, password)\n    .await()`,
    }],
    challenge: {
      title: 'Mission: Async Firebase Login',
      prompt: '`signInWithEmailAndPassword(email, password).await()` use karo.',
      starterCode: `suspend fun login(email: String, password: String) {\n    // FirebaseAuth login + await()\n}`,
      solutionCode: `suspend fun login(email: String, password: String) {\n    FirebaseAuth.getInstance()\n        .signInWithEmailAndPassword(email, password)\n        .await()\n}`,
      hints: ['`FirebaseAuth.getInstance().signInWithEmailAndPassword(email, password).await()` likho.'],
      rules: [
        { pattern: 'signInWithEmailAndPassword', mustExist: true, errorTitle: '`signInWithEmailAndPassword` missing', errorHint: 'Firebase Auth method call karo.' },
        { pattern: '\\.await\\s*\\(\\s*\\)', mustExist: true, errorTitle: '`.await()` missing', errorHint: 'Callback hell avoid karke coroutine `.await()` use karo.' },
      ],
      successMessage: 'Secure Firebase Auth ready! 🔥',
    },
    quickCheck: [{ question: 'Firebase Auth user ID ko Firestore rules me kaise access karte hain?', options: ['request.auth.uid', 'user.pass', 'window.id'], correctIndex: 0, explanation: 'Always check `request.auth != null && request.auth.uid == userId`.' }],
  },
  {
    id: 'fb-2', trackId: 'firebase-core', order: 2, level: 'Intermediate',
    title: 'Firestore Real-Time `callbackFlow`',
    subtitle: 'Live chat, notes & scores bina memory leaks ke',
    xp: 150, durationMin: 8,
    story: 'Firestore `addSnapshotListener` ko Kotlin `Flow` me convert karo aur `awaitClose { reg.remove() }` se billing & memory leak bachao!',
    concepts: [{
      heading: 'Leak-Free Firestore Stream',
      explanation: '`awaitClose` listener auto-remove kar deta hai jab ViewModel/screen close hoti hai.',
      code: `fun observe(): Flow<List<Note>> = callbackFlow {\n    val reg = db.collection("notes").addSnapshotListener { s, e ->\n        if (e != null) { close(e); return@addSnapshotListener }\n        trySend(s?.toObjects(Note::class.java).orEmpty())\n    }\n    awaitClose { reg.remove() }\n}`,
    }],
    challenge: {
      title: 'Mission: Safe Snapshot Listener',
      prompt: '`callbackFlow` me `addSnapshotListener` aur `awaitClose { reg.remove() }` likho.',
      starterCode: `fun observeNotes(): Flow<List<Note>> = callbackFlow {\n    val reg = db.collection("notes").addSnapshotListener { _, _ -> }\n    // cleanup add karo\n}`,
      solutionCode: `fun observeNotes(): Flow<List<Note>> = callbackFlow {\n    val reg = db.collection("notes").addSnapshotListener { snap, _ ->\n        trySend(snap?.toObjects(Note::class.java).orEmpty())\n    }\n    awaitClose { reg.remove() }\n}`,
      hints: ['`awaitClose { reg.remove() }` zaroor add karo!'],
      rules: [
        { pattern: 'callbackFlow', mustExist: true, errorTitle: '`callbackFlow` missing', errorHint: 'Listener ko Flow me convert karo.' },
        { pattern: 'awaitClose\\s*\\{', mustExist: true, errorTitle: '`awaitClose` missing!', errorHint: 'Listener leak & extra Firebase billing rokne ke liye `awaitClose { reg.remove() }` likho!' },
      ],
      successMessage: 'Production Firebase streaming! ⚡',
    },
    quickCheck: [{ question: 'Firestore `toObject(User::class.java)` crash hone ka #1 reason?', options: ['Data class me default values missing (no-arg constructor)', 'Dark mode', 'Small font'], correctIndex: 0, explanation: 'Always give default values like `val name: String = ""`.' }],
  },
  {
    id: 'fb-3', trackId: 'firebase-core', order: 3, level: 'Boss',
    title: 'BOSS: Production Security Rules',
    subtitle: 'Open-Rules Breach ko rok kar user data protect karo',
    xp: 200, durationMin: 8,
    story: '⚔️ BOSS BATTLE: Test mode (`allow read, write: if true;`) hackers ko poora database de deta hai! UID-based rule likho.',
    concepts: [{
      heading: 'Zero-Trust Firestore Rules',
      explanation: 'Sirf authenticated owner hi apna document read/write kar sakta hai.',
      code: `match /users/{userId} {\n  allow read, write: if request.auth != null && request.auth.uid == userId;\n}`,
    }],
    challenge: {
      title: 'Boss Fight: Lock Firestore Rules',
      prompt: '`if true` hata kar `request.auth != null && request.auth.uid == userId` lagao.',
      starterCode: `match /users/{userId} {\n  allow read, write: if true;\n}`,
      solutionCode: `match /users/{userId} {\n  allow read, write: if request.auth != null && request.auth.uid == userId;\n}`,
      hints: ['`request.auth != null && request.auth.uid == userId` rule use karo.'],
      rules: [
        { pattern: 'if\\s+true', mustExist: false, errorTitle: 'CRITICAL: `if true` hatao!', errorHint: 'Test mode production database ko completely public kar deta hai!' },
        { pattern: 'request\\.auth\\.uid\\s*==\\s*userId', mustExist: true, errorTitle: 'UID ownership check missing', errorHint: '`request.auth != null && request.auth.uid == userId` lagao.' },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 Firebase secured!',
    },
    quickCheck: [{ question: 'Admin-only writes protect karne ke liye Firebase me best approach?', options: ['Custom Auth Claims / Cloud Functions', 'Hide button in UI only', 'Comments'], correctIndex: 0, explanation: 'UI hiding is never security — enforce in Security Rules or backend!' }],
  },
];
