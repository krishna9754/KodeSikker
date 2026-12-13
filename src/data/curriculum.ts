import type { Quest, Track } from '../types';

export const TRACKS: Track[] = [
  {
    id: 'kotlin',
    name: 'Kotlin Forge',
    tagline: 'Null safety, Lambdas, Data classes & Coroutines mastery',
    color: 'violet',
    hex: '#7f52ff',
    icon: '⚔️',
    bossName: 'NullPointer Dragon',
    totalQuests: 10,
  },
  {
    id: 'compose',
    name: 'Compose Citadel',
    tagline: 'Declarative UI, State, Recomposition & Side Effects',
    color: 'emerald',
    hex: '#00e5a0',
    icon: '🎨',
    bossName: 'Recomposition Hydra',
    totalQuests: 10,
  },
  {
    id: 'retrofit',
    name: 'Retrofit Outpost',
    tagline: 'REST APIs, OkHttp Interceptors, Error Handling & Offline Sync',
    color: 'cyan',
    hex: '#00d2ff',
    icon: '🌐',
    bossName: 'Timeout Leviathan',
    totalQuests: 10,
  },
  {
    id: 'architecture',
    name: 'Arch Sanctuary',
    tagline: 'MVC vs MVP vs MVVM, StateFlow & Clean Architecture',
    color: 'amber',
    hex: '#ffb800',
    icon: '🏛️',
    bossName: 'God-Activity Titan',
    totalQuests: 10,
  },
];

export const QUESTS: Quest[] = [
  // ==================== KOTLIN TRACK ====================
  {
    id: 'kt-1',
    trackId: 'kotlin',
    order: 1,
    level: 'Beginner',
    title: 'Variables & Null Safety Shield',
    subtitle: 'val vs var aur Billion Dollar Mistake se bachna',
    xp: 100,
    durationMin: 6,
    story: 'Swagat hai Hero! Android world ka sabse bada villain hai NullPointerException (NPE). Aaj tum val/var aur Kotlin ke Null Safety shield (?., ?:) ko master karoge!',
    concepts: [
      {
        heading: 'val (Immutable) vs var (Mutable)',
        explanation: 'Hamesha default me `val` use karo jab value change na karni ho — code safe aur bug-free rehta hai. `var` tabhi lo jab reassign karna zaroori ho.',
        code: `val appName: String = "KodeSikker" // read-only
var score: Int = 0                 // mutable
score += 50`,
        proTip: 'Company interviews me hamesha bolna: "Prefer val over var for thread safety and predictability."',
      },
      {
        heading: 'Nullable Types & Elvis Operator (?:)',
        explanation: 'Normal `String` me `null` nahi aa sakta. Agar null allow karna hai to `String?` likho. Safe call `?.` aur Elvis `?:` se crash ZERO ho jata hai!',
        code: `val userName: String? = null
val displayName: String = userName ?: "Guest Hero"
val length: Int = userName?.length ?: 0`,
      },
    ],
    challenge: {
      title: 'Mission: Safe Greeting Builder',
      prompt: 'Ek function `getPlayerGreeting(name: String?): String` banao jo `name` null hone par `"Guest"` use kare (Elvis operator `?:` ke sath) aur `"Welcome, $safeName"` return kare.',
      starterCode: `fun getPlayerGreeting(name: String?): String {
    // Yahan safeName ko Elvis operator (?:) se nikalo
    val safeName = name
    return ""
}`,
      solutionCode: `fun getPlayerGreeting(name: String?): String {
    val safeName = name ?: "Guest"
    return "Welcome, $safeName"
}`,
      hints: [
        'Nullable `name` ko handle karne ke liye `name ?: "Guest"` use karo.',
        'Double Bang `!!` bilkul mat lagana — woh null hone par crash karega!',
        'String template `"Welcome, $safeName"` return karo.',
      ],
      rules: [
        {
          pattern: 'fun\\s+getPlayerGreeting\\s*\\(',
          mustExist: true,
          errorTitle: 'Function signature missing',
          errorHint: '`fun getPlayerGreeting(name: String?): String` ka naam ya parameters change mat karo.',
        },
        {
          pattern: '!!',
          mustExist: false,
          errorTitle: 'Danger! `!!` (Not-null assertion) use kiya',
          errorHint: 'Bhai `!!` lagane se null aane par app crash ho jayegi (NPE). Iske bajay Elvis operator `?:` use karo!',
        },
        {
          pattern: '\\?:\\s*"Guest"',
          mustExist: true,
          errorTitle: 'Elvis operator `?: "Guest"` missing hai',
          errorHint: 'Jab `name` null ho to default value `"Guest"` dene ke liye `val safeName = name ?: "Guest"` likho.',
        },
        {
          pattern: 'return\\s+"Welcome,',
          mustExist: true,
          errorTitle: 'Return string format check karo',
          errorHint: 'Function se `return "Welcome, $safeName"` return karna zaroori hai.',
        },
      ],
      successMessage: 'Badiya! NullPointerException ko pehli hi fight me khatam kar diya! 🛡️',
    },
    quickCheck: [
      {
        question: 'Agar `val name: String? = null` hai, to `name?.length ?: -1` ka output kya hoga?',
        options: ['null', '0', '-1', 'NullPointerException'],
        correctIndex: 2,
        explanation: '`?.` null return karta hai, aur Elvis `?:` null milte hi right-side value `-1` de deta hai.',
      },
      {
        question: 'Company projects me `val` ko `var` se zyada kyu prefer karte hain?',
        options: ['val faster run hota hai', 'Accidental mutation aur threading bugs rukte hain', 'val me sirf Int store hota hai', 'var deprecated hai'],
        correctIndex: 1,
        explanation: 'Immutability (`val`) se state predict karna aasaan hota hai aur Compose/Multithreading bugs kam hote hain.',
      },
    ],
  },
  {
    id: 'kt-2',
    trackId: 'kotlin',
    order: 2,
    level: 'Intermediate',
    title: 'Data Classes & Collection Magic',
    subtitle: 'data class, filter, map aur immutable updates',
    xp: 140,
    durationMin: 8,
    story: 'Ab tum Guild Inventory bana rahe ho. Java ke 80 lines ke boilerplate POJO ko Kotlin sirf 1 line ke `data class` me uda deta hai!',
    concepts: [
      {
        heading: 'Data Class Superpowers',
        explanation: '`data class` automatically `equals()`, `hashCode()`, `toString()`, aur `copy()` generate karta hai — Compose & MVVM state ke liye perfect!',
        code: `data class Task(val id: Int, val title: String, val done: Boolean = false)

val t1 = Task(1, "Learn Kotlin")
val t2 = t1.copy(done = true) // original untouched!`,
      },
      {
        heading: 'Functional Collections: filter & map',
        explanation: 'Manual `for` loops ke bajay `filter` aur `map` likhne se code clean aur readable banta hai.',
        code: `val activeTitles = tasks
    .filter { !it.done }
    .map { it.title }`,
        proTip: 'Chain karte waqt pehle `filter` karo phir `map` — performance better milti hai!',
      },
    ],
    challenge: {
      title: 'Mission: Filter Active Users',
      prompt: 'Ek `data class User(val name: String, val isActive: Boolean)` banao aur `getActiveNames(users: List<User>): List<String>` me `filter` + `map` use karke active users ke names return karo.',
      starterCode: `data class User(val name: String, val isActive: Boolean)

fun getActiveNames(users: List<User>): List<String> {
    // filter aur map chain karo
    return emptyList()
}`,
      solutionCode: `data class User(val name: String, val isActive: Boolean)

fun getActiveNames(users: List<User>): List<String> {
    return users
        .filter { it.isActive }
        .map { it.name }
}`,
      hints: [
        'Pehle `users.filter { it.isActive }` se active users chhaanto.',
        'Uske baad `.map { it.name }` se unke names nikaalo.',
      ],
      rules: [
        {
          pattern: 'data\\s+class\\s+User',
          mustExist: true,
          errorTitle: '`data class User` missing hai',
          errorHint: 'Regular `class` ke bajay `data class User(...)` use karo taaki `copy()` aur `equals()` auto-generate hon.',
        },
        {
          pattern: '\\.filter\\s*\\{',
          mustExist: true,
          errorTitle: '`.filter { ... }` use nahi kiya',
          errorHint: 'Active users ko nikalne ke liye `users.filter { it.isActive }` likho.',
        },
        {
          pattern: '\\.map\\s*\\{',
          mustExist: true,
          errorTitle: '`.map { ... }` use nahi kiya',
          errorHint: '`User` object ko `String` name me convert karne ke liye `.map { it.name }` chain karo.',
        },
      ],
      successMessage: 'Zabardast! Clean functional Kotlin likha tumne! ⚡',
    },
    quickCheck: [
      {
        question: '`data class` me `copy()` function ka main use kya hai?',
        options: ['Deep copy of nested DB', 'Kuch fields change karke naya immutable object banana', 'Memory delete karna', 'JSON parse karna'],
        correctIndex: 1,
        explanation: 'StateFlow/Compose me purana state object mutate karne ke bajay `state.copy(isLoading = true)` se naya object emit karte hain.',
      },
      {
        question: '`listOf(1,2,3,4).filter { it % 2 == 0 }.map { it * 10 }` kya dega?',
        options: ['[10, 30]', '[20, 40]', '[2, 4]', '[10, 20, 30, 40]'],
        correctIndex: 1,
        explanation: 'Pehle even numbers `[2, 4]` filter hue, phir 10 se multiply hokar `[20, 40]` bane.',
      },
    ],
  },
  {
    id: 'kt-3',
    trackId: 'kotlin',
    order: 3,
    level: 'Advanced',
    title: 'Sealed Classes & UiState Mastery',
    subtitle: 'Exhaustive when ke saath bulletproof UI states',
    xp: 180,
    durationMin: 10,
    story: 'Senior Android devs `Boolean isLoading` + `String? error` ke confusion se bachne ke liye `sealed interface` / `sealed class` use karte hain!',
    concepts: [
      {
        heading: 'Why Sealed Class Beats Booleans',
        explanation: 'Ek screen ya to Loading hogi, ya Success hogi, ya Error. `sealed interface UiState` compiler ko force karta hai ki saare cases handle karo!',
        code: `sealed interface UiState<out T> {
    data object Loading : UiState<Nothing>
    data class Success<T>(val data: T) : UiState<T>
    data class Error(val message: String) : UiState<Nothing>
}`,
      },
      {
        heading: 'Exhaustive `when` Expression',
        explanation: 'Jab `when` me `UiState` pass karte ho, agar koi ek case miss kar do to Kotlin compile-time error de deta hai — runtime surprise zero!',
        code: `when (state) {
    is UiState.Loading -> showSpinner()
    is UiState.Success -> showData(state.data)
    is UiState.Error -> showError(state.message)
}`,
      },
    ],
    challenge: {
      title: 'Mission: Network Result Wrapper',
      prompt: 'Ek `sealed class ApiResult` banao jisme `Loading` (object), `Success(val data: String)` (data class), aur `Error(val msg: String)` (data class) ho. Phir `render(result: ApiResult)` me `when` use karo.',
      starterCode: `sealed class ApiResult {
    // Loading, Success aur Error define karo
}

fun render(result: ApiResult): String {
    return when (result) {
        else -> "TODO"
    }
}`,
      solutionCode: `sealed class ApiResult {
    data object Loading : ApiResult()
    data class Success(val data: String) : ApiResult()
    data class Error(val msg: String) : ApiResult()
}

fun render(result: ApiResult): String {
    return when (result) {
        is ApiResult.Loading -> "Loading..."
        is ApiResult.Success -> result.data
        is ApiResult.Error -> result.msg
    }
}`,
      hints: [
        'Subclass me `: ApiResult()` inherit karna mat bhoolna.',
        '`when (result)` me `else` hata kar teeno branches handle karo — yahi sealed class ka asli faida hai!',
      ],
      rules: [
        {
          pattern: 'sealed\\s+(class|interface)\\s+ApiResult',
          mustExist: true,
          errorTitle: '`sealed class ApiResult` missing hai',
          errorHint: 'Restricted hierarchy banane ke liye `sealed class ApiResult` declare karo.',
        },
        {
          pattern: 'Success\\s*\\(',
          mustExist: true,
          errorTitle: '`Success` subclass missing hai',
          errorHint: '`data class Success(val data: String) : ApiResult()` add karo.',
        },
        {
          pattern: 'Error\\s*\\(',
          mustExist: true,
          errorTitle: '`Error` subclass missing hai',
          errorHint: '`data class Error(val msg: String) : ApiResult()` add karo.',
        },
        {
          pattern: 'else\\s*->',
          mustExist: false,
          errorTitle: '`else ->` branch avoid karo!',
          errorHint: 'Sealed class me `else` lagane se compile-time safety khatam ho jati hai! Teeno cases explicitly handle karo.',
        },
      ],
      successMessage: 'Pro level! Ab tumhara UI state logic impossible states ko allow hi nahi karta! 🔥',
    },
    quickCheck: [
      {
        question: 'Sealed class ka sabse bada advantage enum class ke upar kya hai?',
        options: ['Sealed class slow hoti hai', 'Har subclass apna alag state/data fields rakh sakti hai', 'Sealed class Kotlin me nahi hoti', 'Enum se zyada memory leti hai'],
        correctIndex: 1,
        explanation: 'Enum constants ek hi fixed shape ke hote hain, jabki Sealed subclasses me alag-alag data fields (`Success(data)`, `Error(code, msg)`) ho sakte hain.',
      },
    ],
  },
  {
    id: 'kt-4',
    trackId: 'kotlin',
    order: 4,
    level: 'Boss',
    title: 'BOSS: Coroutines & Flow Rescue',
    subtitle: 'ANR crash roko: suspend, Dispatchers.IO & Flow',
    xp: 260,
    durationMin: 12,
    story: '⚔️ BOSS BATTLE: NullPointer Dragon ne Main Thread block kar diya hai! App freeze (ANR) hone wali hai. Coroutines aur Dispatchers.IO se ise harao!',
    concepts: [
      {
        heading: 'suspend Functions & Dispatchers',
        explanation: 'Network/DB calls kabhi Main Thread par mat chalao! `withContext(Dispatchers.IO)` heavy kaam background thread par bhejta hai bina callback hell ke.',
        code: `suspend fun fetchProfile(id: String): User =
    withContext(Dispatchers.IO) {
        api.getUser(id)
    }`,
      },
      {
        heading: 'Kotlin Flow (Cold Async Stream)',
        explanation: 'Multiple values time ke sath emit karni hon (jaise search results, Firebase real-time updates) to `Flow` use karo.',
        code: `fun observeScore(): Flow<Int> = flow {
    emit(10)
    delay(500)
    emit(20)
}.flowOn(Dispatchers.IO)`,
      },
    ],
    challenge: {
      title: 'Boss Fight: Offload Heavy Work to IO',
      prompt: 'Ek `suspend fun loadUserData(): String` banao jo `withContext(Dispatchers.IO)` ke andar kaam run kare (Main thread safe).',
      starterCode: `// suspend aur withContext(Dispatchers.IO) lagao
fun loadUserData(): String {
    return "UserLoadedFromDB"
}`,
      solutionCode: `suspend fun loadUserData(): String = withContext(Dispatchers.IO) {
    "UserLoadedFromDB"
}`,
      hints: [
        '`fun` ke aage `suspend` keyword lagao.',
        '`withContext(Dispatchers.IO) { ... }` me body wrap karo.',
      ],
      rules: [
        {
          pattern: 'suspend\\s+fun\\s+loadUserData',
          mustExist: true,
          errorTitle: '`suspend` keyword missing hai!',
          errorHint: 'Coroutines ke andar non-blocking execution ke liye `suspend fun loadUserData()` likhna zaroori hai.',
        },
        {
          pattern: 'withContext\\s*\\(\\s*Dispatchers\\.IO\\s*\\)',
          mustExist: true,
          errorTitle: '`withContext(Dispatchers.IO)` missing hai!',
          errorHint: 'Main thread freeze (ANR) se bachne ke liye DB/Network kaam `withContext(Dispatchers.IO) { ... }` me daalo.',
        },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 NullPointer Dragon haar gaya — Kotlin Forge clear!',
    },
    quickCheck: [
      {
        question: 'Heavy JSON parsing ke liye kaunsa Dispatcher best hai?',
        options: ['Dispatchers.Main', 'Dispatchers.Default', 'Dispatchers.Unconfined', 'UI Thread'],
        correctIndex: 1,
        explanation: 'CPU-intensive kaam (sorting, heavy JSON parsing) ke liye `Dispatchers.Default`, aur I/O (API/DB) ke liye `Dispatchers.IO` best hai.',
      },
    ],
  },

  // ==================== JETPACK COMPOSE TRACK ====================
  {
    id: 'jc-1',
    trackId: 'compose',
    order: 1,
    level: 'Beginner',
    title: 'First @Composable & Modifiers',
    subtitle: 'XML ko alvida! Declarative UI ki shuruaat',
    xp: 100,
    durationMin: 6,
    story: 'Compose Citadel me tumhara swagat hai! Ab koi findViewById() nahi — UI ab sirf ek Kotlin function hai jo state ko reflect karta hai.',
    concepts: [
      {
        heading: 'Function = UI Element',
        explanation: 'Har Compose UI function `@Composable` annotation se start hota hai aur Capital Letter (PascalCase) me likha jata hai.',
        code: `@Composable
fun HeroCard(name: String) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(text = "Hero: $name")
    }
}`,
      },
      {
        heading: 'Modifier Order Matters!',
        explanation: 'Modifiers top-to-bottom apply hote hain. `.background().padding()` vs `.padding().background()` ka visual result bilkul alag hota hai!',
        code: `Text(
    text = "XP +100",
    modifier = Modifier
        .padding(8.dp)           // outer margin jaisa
        .background(Color.Green) // card color
        .padding(12.dp)          // inner padding
)`,
        proTip: 'Interview favourite question: "What happens if you swap padding and clickable/background in Modifier?"',
      },
    ],
    challenge: {
      title: 'Mission: Build a WelcomeBanner Composable',
      prompt: 'Ek `@Composable fun WelcomeBanner(title: String)` banao jo `Column` aur `Text` render kare aur `Modifier.padding(16.dp)` use kare.',
      starterCode: `// @Composable annotation aur Column + Text add karo
fun WelcomeBanner(title: String) {
    
}`,
      solutionCode: `@Composable
fun WelcomeBanner(title: String) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(text = title)
    }
}`,
      hints: [
        'Function ke upar `@Composable` zaroor lagao.',
        '`Column(modifier = Modifier.padding(16.dp)) { Text(text = title) }` likho.',
      ],
      rules: [
        {
          pattern: '@Composable',
          mustExist: true,
          errorTitle: '`@Composable` annotation missing hai',
          errorHint: 'Compose compiler ko batane ke liye function ke upar `@Composable` lagana compulsory hai.',
        },
        {
          pattern: 'Modifier\\.padding\\s*\\(',
          mustExist: true,
          errorTitle: '`Modifier.padding(...)` missing hai',
          errorHint: 'UI ko breathing space dene ke liye `modifier = Modifier.padding(16.dp)` add karo.',
        },
        {
          pattern: 'Text\\s*\\(',
          mustExist: true,
          errorTitle: '`Text(...)` composable missing hai',
          errorHint: 'Title dikhane ke liye `Text(text = title)` call karo.',
        },
      ],
      successMessage: 'Awesome! Tumhara pehla Jetpack Compose screen ready hai! 🎨',
    },
    quickCheck: [
      {
        question: 'Agar `.background(Color.Red).padding(16.dp)` lagaya jaye to kya hoga?',
        options: ['Red color outer padding ke baad dikhega', 'Red color padding ke saath poore area me dikhega', 'App crash hogi', 'Koi effect nahi'],
        correctIndex: 1,
        explanation: 'Modifier sequential apply hota hai: pehle background fill hua, phir uske andar 16dp content padding bani.',
      },
    ],
  },
  {
    id: 'jc-2',
    trackId: 'compose',
    order: 2,
    level: 'Intermediate',
    title: 'State & remember (Recomposition)',
    subtitle: 'Variable change kiya par UI update kyu nahi hua?',
    xp: 140,
    durationMin: 8,
    story: 'Ye har beginner ki #1 galti hoti hai: normal `var count = 0` badalne par Compose screen redraw nahi hoti! `remember { mutableStateOf(0) }` seekho.',
    concepts: [
      {
        heading: 'remember + mutableStateOf',
        explanation: '`mutableStateOf` value change hone par Compose ko recomposition ka signal deta hai, aur `remember` value ko recomposition ke beech zinda rakhta hai!',
        code: `@Composable
fun CounterButton() {
    var count by remember { mutableStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Clicks: $count")
    }
}`,
        proTip: 'Screen rotate hone par bhi state bachana ho to `rememberSaveable` use karo!',
      },
    ],
    challenge: {
      title: 'Mission: Fix the Broken Counter!',
      prompt: 'Is broken counter ko fix karo: normal `var count = 0` ko `remember { mutableStateOf(0) }` me badlo aur `Button` click par increment karo.',
      starterCode: `@Composable
fun CounterQuest() {
    var count = 0
    Button(onClick = { count++ }) {
        Text("Score: $count")
    }
}`,
      solutionCode: `@Composable
fun CounterQuest() {
    var count by remember { mutableStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Score: $count")
    }
}`,
      hints: [
        '`=` ki jagah `by` delegate use karo: `var count by remember { mutableStateOf(0) }`.',
      ],
      rules: [
        {
          pattern: 'remember\\s*\\{',
          mustExist: true,
          errorTitle: '`remember { ... }` missing hai!',
          errorHint: 'Bina `remember` ke har recomposition par `count` wapas `0` reset ho jayega!',
        },
        {
          pattern: 'mutableStateOf\\s*\\(',
          mustExist: true,
          errorTitle: '`mutableStateOf(...)` missing hai!',
          errorHint: 'Compose sirf observable `State` changes par hi UI redraw karta hai. `mutableStateOf(0)` use karo.',
        },
        {
          pattern: 'Button\\s*\\(',
          mustExist: true,
          errorTitle: '`Button` missing hai',
          errorHint: 'Click handle karne ke liye `Button(onClick = { count++ })` rakho.',
        },
      ],
      successMessage: 'Boom! Ab Compose accurately recompose karega! ⚡',
    },
    quickCheck: [
      {
        question: 'Screen rotation (configuration change) ke baad state kisme survive karta hai?',
        options: ['remember', 'rememberSaveable', 'local var', 'println'],
        correctIndex: 1,
        explanation: '`rememberSaveable` value ko Bundle me save karke configuration changes ke across survive karata hai.',
      },
    ],
  },
  {
    id: 'jc-3',
    trackId: 'compose',
    order: 3,
    level: 'Advanced',
    title: 'State Hoisting & LazyColumn',
    subtitle: 'Stateless reusable components + high-FPS lists',
    xp: 180,
    durationMin: 10,
    story: 'RecyclerView Adapter ke 120 lines bhool jao! Compose ka `LazyColumn` aur State Hoisting pattern tumhe company-ready banata hai.',
    concepts: [
      {
        heading: 'State Hoisting Pattern',
        explanation: 'Child composable ko stateless rakho: `value` neeche pass karo (data flows down) aur `onValueChange` lambda upar bhejo (events flow up)!',
        code: `@Composable
fun SearchBar(query: String, onQueryChange: (String) -> Unit) {
    TextField(value = query, onValueChange = onQueryChange)
}`,
      },
      {
        heading: 'LazyColumn with stable `key`',
        explanation: 'Hamesha `items(list, key = { it.id })` do taaki list reorder/update hone par Compose galat items ko recompose na kare!',
        code: `LazyColumn {
    items(items = quests, key = { it.id }) { quest ->
        QuestRow(quest)
    }
}`,
      },
    ],
    challenge: {
      title: 'Mission: Performant QuestList',
      prompt: '`QuestList` composable me `LazyColumn` aur `items(quests, key = { it.id })` use karke smooth scrolling list banao.',
      starterCode: `@Composable
fun QuestList(quests: List<QuestItem>) {
    // Column ke bajay LazyColumn + items(key = ...) use karo
    Column {
        quests.forEach { q ->
            Text(q.title)
        }
    }
}`,
      solutionCode: `@Composable
fun QuestList(quests: List<QuestItem>) {
    LazyColumn {
        items(quests, key = { it.id }) { q ->
            Text(q.title)
        }
    }
}`,
      hints: [
        '`Column` ko `LazyColumn` se replace karo — badi list me `Column` memory heavy hota hai!',
        '`items(quests, key = { it.id }) { q -> ... }` use karo.',
      ],
      rules: [
        {
          pattern: 'LazyColumn',
          mustExist: true,
          errorTitle: '`LazyColumn` use nahi kiya!',
          errorHint: 'Dynamic list ke liye `Column` saare items ek sath render kar deta hai (lag!). `LazyColumn` use karo.',
        },
        {
          pattern: 'items\\s*\\(',
          mustExist: true,
          errorTitle: '`items(...)` DSL missing hai',
          errorHint: 'LazyColumn ke andar `forEach` nahi, `items(quests, key = { it.id }) { ... }` use karte hain.',
        },
        {
          pattern: 'key\\s*=',
          mustExist: true,
          errorTitle: 'Performance Tip: `key = { it.id }` missing hai!',
          errorHint: 'Stable `key` dene se Compose unnecessary recompositions skip kar deta hai.',
        },
      ],
      successMessage: '60 FPS butter-smooth Compose list unlocked! 🚀',
    },
    quickCheck: [
      {
        question: 'State Hoisting me data aur events ka direction kya hota hai?',
        options: ['Dono upar', 'State down, Events up (UDF)', 'Events down, State up', 'Random'],
        correctIndex: 1,
        explanation: 'Unidirectional Data Flow (UDF): State flows down, Events flow up — testing aur debugging bahut aasaan ho jati hai.',
      },
    ],
  },
  {
    id: 'jc-4',
    trackId: 'compose',
    order: 4,
    level: 'Boss',
    title: 'BOSS: Side Effects (LaunchedEffect)',
    subtitle: 'Recomposition Hydra ko roko — infinite API loops khatam!',
    xp: 260,
    durationMin: 12,
    story: '⚔️ BOSS BATTLE: Ek dev ne API call seedha Composable body me likh diya — har recomposition pe 100 API calls! `LaunchedEffect` se Hydra ko shaant karo.',
    concepts: [
      {
        heading: 'LaunchedEffect(key)',
        explanation: 'Composable body me direct side-effects (API call, Snackbar, analytics) likhna BUG hai! `LaunchedEffect` coroutine launch karta hai sirf tab jab `key` badalti hai.',
        code: `@Composable
fun ProfileScreen(userId: String, viewModel: ProfileViewModel) {
    LaunchedEffect(userId) {
        viewModel.loadProfile(userId)
    }
}`,
      },
    ],
    challenge: {
      title: 'Boss Fight: Stop Infinite API Calls',
      prompt: 'Direct `viewModel.loadProfile(userId)` call ko `LaunchedEffect(userId)` block ke andar daal kar safe banao.',
      starterCode: `@Composable
fun ProfileScreen(userId: String, viewModel: ProfileViewModel) {
    // BUG: Ye har recomposition pe chalega!
    viewModel.loadProfile(userId)
}`,
      solutionCode: `@Composable
fun ProfileScreen(userId: String, viewModel: ProfileViewModel) {
    LaunchedEffect(userId) {
        viewModel.loadProfile(userId)
    }
}`,
      hints: [
        '`LaunchedEffect(userId) { viewModel.loadProfile(userId) }` likho.',
      ],
      rules: [
        {
          pattern: 'LaunchedEffect\\s*\\(\\s*userId\\s*\\)',
          mustExist: true,
          errorTitle: '`LaunchedEffect(userId)` missing hai!',
          errorHint: 'API call ko `LaunchedEffect(userId) { ... }` me wrap karo taaki sirf `userId` change hone par chale.',
        },
        {
          pattern: 'viewModel\\.loadProfile\\s*\\(\\s*userId\\s*\\)',
          mustExist: true,
          errorTitle: '`viewModel.loadProfile(userId)` call missing hai',
          errorHint: 'LaunchedEffect ke andar `viewModel.loadProfile(userId)` ko call karo.',
        },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 Recomposition Hydra shaant ho gaya — Compose Citadel clear!',
    },
    quickCheck: [
      {
        question: 'Agar `LaunchedEffect(Unit)` likhte ho to uska block kitni baar chalega?',
        options: ['Har recomposition pe', 'Sirf composable enter hone par ek baar (jab tak leave na kare)', 'Kabhi nahi', 'Har 1 second baad'],
        correctIndex: 1,
        explanation: '`Unit` kabhi change nahi hota, isliye block ek baar run hota hai jab composable Composition me enter karta hai.',
      },
    ],
  },

  // ==================== RETROFIT TRACK ====================
  {
    id: 'rf-1',
    trackId: 'retrofit',
    order: 1,
    level: 'Beginner',
    title: 'API Interface & @GET Endpoint',
    subtitle: 'Retrofit annotations aur suspend API calls',
    xp: 100,
    durationMin: 6,
    story: 'Retrofit Outpost me ab app zinda hogi! Server se real JSON data mangwane ke liye pehla Retrofit service interface banao.',
    concepts: [
      {
        heading: 'Retrofit Interface with Suspend',
        explanation: 'Modern Android me `Call<T>` ke bajay `suspend fun` use karte hain — seedha Coroutines ke sath seamlessly chalta hai!',
        code: `interface GithubApi {
    @GET("users/{username}")
    suspend fun getUser(
        @Path("username") username: String
    ): UserDto
}`,
      },
    ],
    challenge: {
      title: 'Mission: Define WeatherApi',
      prompt: 'Ek `interface WeatherApi` banao jisme `@GET("weather")` annotation, `suspend fun getWeather`, aur `@Query("city") city: String` ho.',
      starterCode: `interface WeatherApi {
    // @GET, suspend fun aur @Query add karo
}`,
      solutionCode: `interface WeatherApi {
    @GET("weather")
    suspend fun getWeather(@Query("city") city: String): WeatherDto
}`,
      hints: [
        '`@GET("weather")` endpoint ke upar lagao.',
        '`@Query("city") city: String` parameter me likho taaki URL `?city=Delhi` bane.',
      ],
      rules: [
        {
          pattern: '@GET\\s*\\(\\s*"weather"\\s*\\)',
          mustExist: true,
          errorTitle: '`@GET("weather")` annotation missing hai',
          errorHint: 'HTTP GET request define karne ke liye `@GET("weather")` add karo.',
        },
        {
          pattern: 'suspend\\s+fun\\s+getWeather',
          mustExist: true,
          errorTitle: '`suspend fun getWeather` missing hai',
          errorHint: 'Modern Retrofit + Coroutines ke liye `suspend fun` zaroor use karo.',
        },
        {
          pattern: '@Query\\s*\\(\\s*"city"\\s*\\)',
          mustExist: true,
          errorTitle: '`@Query("city")` missing hai',
          errorHint: 'Query parameter `?city=...` bhejne ke liye `@Query("city") city: String` lagao.',
        },
      ],
      successMessage: 'Signal locked! Pehla Retrofit endpoint ready! 🌐',
    },
    quickCheck: [
      {
        question: '`@Path` aur `@Query` me kya difference hai?',
        options: ['Dono same hain', '@Path URL segment replace karta hai (/users/{id}), @Query ?key=val add karta hai', '@Query sirf POST me use hota hai', '@Path deprecated hai'],
        correctIndex: 1,
        explanation: 'Example: `@GET("users/{id}")` me `@Path("id")`, aur `@GET("search?q=kotlin")` me `@Query("q")`.',
      },
    ],
  },
  {
    id: 'rf-2',
    trackId: 'retrofit',
    order: 2,
    level: 'Intermediate',
    title: 'Retrofit Builder & Converter',
    subtitle: 'baseUrl trailing slash trap & Gson/Moshi setup',
    xp: 140,
    durationMin: 8,
    story: 'Kitne developers ka app `IllegalArgumentException: baseUrl must end in /` se crash hota hai! Aaj yeh classic trap forever avoid karna seekho.',
    concepts: [
      {
        heading: 'Singleton Retrofit Instance',
        explanation: 'Retrofit instance banana expensive hota hai — hamesha ek single shared instance rakho (object/Hilt `@Singleton`), aur `baseUrl` hamesha `/` se end karo!',
        code: `val retrofit: Retrofit = Retrofit.Builder()
    .baseUrl("https://api.example.com/v1/")
    .addConverterFactory(GsonConverterFactory.create())
    .build()`,
      },
    ],
    challenge: {
      title: 'Mission: Fix the baseUrl Crash!',
      prompt: 'Is Retrofit builder ko fix karo: `baseUrl` ke end me `/` lagao aur `GsonConverterFactory.create()` add karo.',
      starterCode: `val retrofit = Retrofit.Builder()
    .baseUrl("https://api.kodesikker.dev/v1")
    .build()`,
      solutionCode: `val retrofit = Retrofit.Builder()
    .baseUrl("https://api.kodesikker.dev/v1/")
    .addConverterFactory(GsonConverterFactory.create())
    .build()`,
      hints: [
        'Retrofit rule: `baseUrl` MUST end with a forward slash `/`!',
        'JSON ko Kotlin object me badalne ke liye `.addConverterFactory(GsonConverterFactory.create())` lagao.',
      ],
      rules: [
        {
          pattern: 'baseUrl\\s*\\(\\s*"https://[^"]+/"\\s*\\)',
          mustExist: true,
          errorTitle: 'Crash Alert! `baseUrl` `/` se end nahi ho raha!',
          errorHint: 'Retrofit throw karega `IllegalArgumentException: baseUrl must end in /`. URL ke last me `/` lagao!',
        },
        {
          pattern: 'addConverterFactory\\s*\\(',
          mustExist: true,
          errorTitle: 'ConverterFactory missing hai!',
          errorHint: 'JSON parse karne ke liye `.addConverterFactory(GsonConverterFactory.create())` add karo.',
        },
      ],
      successMessage: 'Crash prevented! Tumne classic Retrofit trap pakad liya! 🛡️',
    },
    quickCheck: [
      {
        question: 'Company projects me Retrofit ko baar-baar `Retrofit.Builder()` kyu nahi call karna chahiye?',
        options: ['Memory aur connection pool waste hota hai — Singleton reuse karo', 'Retrofit sirf 1 call allow karta hai', 'Gradle error aata hai', 'Kotlin syntax error'],
        correctIndex: 0,
        explanation: 'Ek shared OkHttpClient + Retrofit instance connection pooling & caching reuse karta hai.',
      },
    ],
  },
  {
    id: 'rf-3',
    trackId: 'retrofit',
    order: 3,
    level: 'Advanced',
    title: 'OkHttp Auth Interceptor',
    subtitle: 'Har API call me automatically Bearer token bhejo',
    xp: 180,
    durationMin: 10,
    story: '50 API endpoints me manually `@Header("Authorization")` likhne ka zamana gaya! Company level apps OkHttp Interceptor use karti hain.',
    concepts: [
      {
        heading: 'Centralized Auth Header Injection',
        explanation: 'Interceptor request ko network par jaane se pehle intercept karta hai, `newBuilder()` se token attach karta hai, aur `chain.proceed()` karta hai.',
        code: `val authInterceptor = Interceptor { chain ->
    val request = chain.request().newBuilder()
        .addHeader("Authorization", "Bearer $token")
        .build()
    chain.proceed(request)
}`,
      },
    ],
    challenge: {
      title: 'Mission: Build AuthInterceptor',
      prompt: '`Interceptor { chain -> ... }` banao jo `addHeader("Authorization", "Bearer $token")` lagaye aur `chain.proceed(request)` call kare.',
      starterCode: `val authInterceptor = Interceptor { chain ->
    val request = chain.request().newBuilder()
        .build()
    request // BUG: chain.proceed miss hai!
}`,
      solutionCode: `val authInterceptor = Interceptor { chain ->
    val request = chain.request().newBuilder()
        .addHeader("Authorization", "Bearer $token")
        .build()
    chain.proceed(request)
}`,
      hints: [
        '`.addHeader("Authorization", "Bearer $token")` add karo.',
        'Last line par `chain.proceed(request)` return karo.',
      ],
      rules: [
        {
          pattern: 'addHeader\\s*\\(\\s*"Authorization"',
          mustExist: true,
          errorTitle: '`Authorization` header missing hai',
          errorHint: 'Token attach karne ke liye `.addHeader("Authorization", "Bearer $token")` use karo.',
        },
        {
          pattern: 'chain\\.proceed\\s*\\(',
          mustExist: true,
          errorTitle: '`chain.proceed(request)` missing hai!',
          errorHint: 'Modified request ko aage server tak bhejne ke liye `chain.proceed(request)` call karna zaroori hai.',
        },
      ],
      successMessage: 'Company-level networking unlocked! Auth automated! 🔐',
    },
    quickCheck: [
      {
        question: 'Expired JWT token ko silently refresh karne ke liye OkHttp ka kaunsa feature use hota hai?',
        options: ['Animator', 'Authenticator', 'RecyclerView', 'BroadcastReceiver'],
        correctIndex: 1,
        explanation: 'OkHttp `Authenticator` 401 Unauthorized response aane par automatically token refresh karke request retry kar sakta hai.',
      },
    ],
  },
  {
    id: 'rf-4',
    trackId: 'retrofit',
    order: 4,
    level: 'Boss',
    title: 'BOSS: Safe API Call Wrapper',
    subtitle: 'Timeout Leviathan se app ko crash hone se bachao',
    xp: 260,
    durationMin: 12,
    story: '⚔️ BOSS BATTLE: User ka internet slow ho gaya! `IOException` aur `HttpException` ne app crash kar diya. Ek safe `try/catch` wrapper banao!',
    concepts: [
      {
        heading: 'Handling IOException & HttpException',
        explanation: 'Network failure = `IOException` (no internet/timeout), 4xx/5xx server error = `HttpException`. Note: `CancellationException` ko kabhi swallow mat karna!',
        code: `try {
    Result.success(api.getData())
} catch (e: IOException) {
    Result.failure(Exception("No internet connection"))
} catch (e: HttpException) {
    Result.failure(Exception("Server error: \${e.code()}"))
}`,
      },
    ],
    challenge: {
      title: 'Boss Fight: Bulletproof Repository Call',
      prompt: '`fetchSafe()` me `try/catch` lagao jo `IOException` aur `HttpException` dono ko alag handle kare aur user-friendly message return kare.',
      starterCode: `suspend fun fetchSafe(api: GithubApi): String {
    // try / catch IOException & HttpException lagao
    return api.getUser("octocat").name
}`,
      solutionCode: `suspend fun fetchSafe(api: GithubApi): String {
    return try {
        api.getUser("octocat").name
    } catch (e: IOException) {
        "Check your internet"
    } catch (e: HttpException) {
        "Server error: \${e.code()}"
    }
}`,
      hints: [
        '`try { ... } catch (e: IOException) { ... } catch (e: HttpException) { ... }` likho.',
      ],
      rules: [
        {
          pattern: 'try\\s*\\{',
          mustExist: true,
          errorTitle: '`try` block missing hai!',
          errorHint: 'Network calls kabhi bhi fail ho sakti hain — `try/catch` ke bina app crash ho jayegi.',
        },
        {
          pattern: 'catch\\s*\\([^)]*IOException',
          mustExist: true,
          errorTitle: '`IOException` handle nahi kiya',
          errorHint: 'No internet / timeout errors ke liye `catch (e: IOException)` add karo.',
        },
        {
          pattern: 'catch\\s*\\([^)]*HttpException',
          mustExist: true,
          errorTitle: '`HttpException` handle nahi kiya',
          errorHint: '404 / 500 server errors handle karne ke liye `catch (e: HttpException)` add karo.',
        },
      ],
      successMessage: 'BOSS DEFEATED! 🏆 Timeout Leviathan khatam — Retrofit Outpost clear!',
    },
    quickCheck: [
      {
        question: 'Coroutines me generic `catch (e: Exception)` likhte waqt kaunse exception ko rethrow karna chahiye?',
        options: ['NullPointerException', 'CancellationException', 'IOException', 'NumberFormatException'],
        correctIndex: 1,
        explanation: 'Agar `CancellationException` swallow kar liya to structured concurrency toot jati hai aur coroutines leak ho sakti hain!',
      },
    ],
  },

  // ==================== ARCHITECTURE TRACK (MVC / MVP / MVVM) ====================
  {
    id: 'ar-1',
    trackId: 'architecture',
    order: 1,
    level: 'Beginner',
    title: 'MVC Pattern: Know the Classic',
    subtitle: 'Model, View, Controller — aur kyu Activity bloated hoti hai',
    xp: 100,
    durationMin: 6,
    story: 'Arch Sanctuary me kadam rakho! Architecture samajhne ke liye sabse pehle MVC ki strength aur uski famous Android limitation samjho.',
    concepts: [
      {
        heading: 'MVC in Android',
        explanation: '**Model** = Data/Business logic (`UserRepository`), **View** = XML Layout, **Controller** = Activity/Fragment. Problem: Android me Activity View aur Controller dono ban jati hai ("God Activity")!',
        code: `// Model
class CounterModel {
    var count = 0
    fun increment() { count++ }
}
// Controller (Activity) connects Model <-> View
class MainActivity : AppCompatActivity() {
    private val model = CounterModel()
    fun onAddClick() {
        model.increment()
        textView.text = model.count.toString()
    }
}`,
      },
    ],
    challenge: {
      title: 'Mission: Separate Model from Controller',
      prompt: '`LoginController` ke andar hardcoded logic ko `UserModel` class me rakho aur controller se `model.validate(email)` call karo.',
      starterCode: `class UserModel {
    fun validate(email: String): Boolean = email.contains("@")
}

class LoginController(private val model: UserModel) {
    fun submit(email: String): String {
        // model.validate(email) call karo
        return "Invalid"
    }
}`,
      solutionCode: `class UserModel {
    fun validate(email: String): Boolean = email.contains("@")
}

class LoginController(private val model: UserModel) {
    fun submit(email: String): String {
        return if (model.validate(email)) "Success" else "Invalid"
    }
}`,
      hints: [
        'Controller ko direct regex/validation logic nahi rakhna chahiye — `model.validate(email)` call karo!',
      ],
      rules: [
        {
          pattern: 'model\\.validate\\s*\\(\\s*email\\s*\\)',
          mustExist: true,
          errorTitle: '`model.validate(email)` call missing hai',
          errorHint: 'Validation responsibility Model ki hai. Controller se `model.validate(email)` invoke karo.',
        },
        {
          pattern: 'if\\s*\\(',
          mustExist: true,
          errorTitle: 'Conditional result return karo',
          errorHint: '`if (model.validate(email)) "Success" else "Invalid"` return karo.',
        },
      ],
      successMessage: 'Nice! MVC ka separation of concerns crystal clear ho gaya! 🏛️',
    },
    quickCheck: [
      {
        question: 'Android me MVC ka sabse bada drawback kya tha?',
        options: ['JSON nahi chalta', 'Activity/Fragment me View aur Controller tightly coupled ho jate hain (hard to unit test)', 'Kotlin support nahi karta', 'Slow animations'],
        correctIndex: 1,
        explanation: 'Tight coupling ke karan JUnit se pure JVM par Activity logic test karna mushkil hota tha.',
      },
    ],
  },
  {
    id: 'ar-2',
    trackId: 'architecture',
    order: 2,
    level: 'Intermediate',
    title: 'MVP Pattern: Contract & Testability',
    subtitle: 'View Interface se pure JVM unit tests unlocked!',
    xp: 140,
    durationMin: 8,
    story: 'MVP ne MVC ki coupling problem solve ki! Presenter ko Activity ka pata hi nahi hota — sirf ek `View` interface se baat karta hai.',
    concepts: [
      {
        heading: 'MVP Contract Interface',
        explanation: '**View** sirf dumb display hai (`showLoading()`, `showData()`). **Presenter** logic hold karta hai aur interface ke through View update karta hai.',
        code: `interface LoginView {
    fun showSuccess()
    fun showError(msg: String)
}

class LoginPresenter(private val view: LoginView) {
    fun onLoginClick(email: String) {
        if (email.isBlank()) view.showError("Empty email")
        else view.showSuccess()
    }
}`,
      },
    ],
    challenge: {
      title: 'Mission: Wire MVP Presenter',
      prompt: '`ProfilePresenter` banao jo `ProfileView` interface le aur `load()` me `view.showName("Krishna")` call kare.',
      starterCode: `interface ProfileView {
    fun showName(name: String)
}

class ProfilePresenter(private val view: ProfileView) {
    fun load() {
        // view interface method call karo
    }
}`,
      solutionCode: `interface ProfileView {
    fun showName(name: String)
}

class ProfilePresenter(private val view: ProfileView) {
    fun load() {
        view.showName("Krishna")
    }
}`,
      hints: [
        'Activity ka direct reference kabhi mat lena — sirf `view.showName("Krishna")` call karo!',
      ],
      rules: [
        {
          pattern: 'interface\\s+ProfileView',
          mustExist: true,
          errorTitle: '`ProfileView` interface missing hai',
          errorHint: 'MVP me Presenter aur View ko decouple karne ke liye `interface ProfileView` zaroori hai.',
        },
        {
          pattern: 'view\\.showName\\s*\\(',
          mustExist: true,
          errorTitle: '`view.showName(...)` call missing hai',
          errorHint: 'Presenter ko UI update karne ke liye `view.showName("Krishna")` call karna chahiye.',
        },
      ],
      successMessage: 'Clean MVP! Ab fake View pass karke Presenter test karna super easy hai! ✅',
    },
    quickCheck: [
      {
        question: 'MVP aur MVVM me ek major architectural difference kya hai?',
        options: ['MVP me ViewModel hota hai', 'MVP me Presenter View ka reference rakhta hai; MVVM me ViewModel View ko bilkul nahi jaanta!', 'MVVM me XML nahi chalta', 'Dono 100% same hain'],
        correctIndex: 1,
        explanation: 'MVVM me ViewModel sirf state (`StateFlow`/`LiveData`) expose karta hai — memory leak risk aur boilerplate interfaces khatam!',
      },
    ],
  },
  {
    id: 'ar-3',
    trackId: 'architecture',
    order: 3,
    level: 'Advanced',
    title: 'MVVM with StateFlow',
    subtitle: 'Industry standard: Private MutableStateFlow + Public StateFlow',
    xp: 190,
    durationMin: 10,
    story: 'Ye hai aaj ki Android industry ka KING pattern! Google recommend karta hai MVVM + Unidirectional Data Flow (UDF) with `StateFlow`.',
    concepts: [
      {
        heading: 'Encapsulated StateFlow Pattern',
        explanation: '`_uiState` hamesha `private` (`MutableStateFlow`) rakho taaki UI directly state mutate na kar sake. Bahar sirf read-only `uiState: StateFlow` expose karo via `.asStateFlow()`.',
        code: `class QuestViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(QuestUiState())
    val uiState: StateFlow<QuestUiState> = _uiState.asStateFlow()

    fun completeQuest() {
        _uiState.update { it.copy(xp = it.xp + 100) }
    }
}`,
      },
    ],
    challenge: {
      title: 'Mission: Encapsulate StateFlow Safely',
      prompt: 'Is ViewModel ko fix karo: `_count` ko `private` banao aur read-only `val count: StateFlow<Int> = _count.asStateFlow()` expose karo.',
      starterCode: `class CounterViewModel : ViewModel() {
    // BUG: Public MutableStateFlow — koi bhi screen change kar sakti hai!
    val count = MutableStateFlow(0)

    fun increment() {
        count.value += 1
    }
}`,
      solutionCode: `class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()

    fun increment() {
        _count.update { it + 1 }
    }
}`,
      hints: [
        '`private val _count = MutableStateFlow(0)` banao.',
        '`val count: StateFlow<Int> = _count.asStateFlow()` expose karo.',
      ],
      rules: [
        {
          pattern: 'private\\s+val\\s+_count\\s*=\\s*MutableStateFlow',
          mustExist: true,
          errorTitle: '`_count` private nahi hai!',
          errorHint: 'Encapsulation rule: `MutableStateFlow` hamesha `private val _count` hona chahiye taaki UI directly modify na kar sake.',
        },
        {
          pattern: 'asStateFlow\\s*\\(\\s*\\)',
          mustExist: true,
          errorTitle: '`.asStateFlow()` missing hai!',
          errorHint: 'Public side par read-only `val count: StateFlow<Int> = _count.asStateFlow()` expose karo.',
        },
      ],
      successMessage: 'Interview-ready MVVM! Tumne strict encapsulation implement kiya! 👑',
    },
    quickCheck: [
      {
        question: 'ViewModel ko `Activity` ya `Context` ka reference kyu nahi rakhna chahiye?',
        options: ['Syntax error aata hai', 'Configuration change pe memory leak ho sakta hai', 'ViewModel slow ho jata hai', 'Sirf Compose ke liye rule hai'],
        correctIndex: 1,
        explanation: 'ViewModel screen rotation ke across survive karta hai, isliye destroyed Activity hold karne par bada memory leak hota hai.',
      },
    ],
  },
  {
    id: 'ar-4',
    trackId: 'architecture',
    order: 4,
    level: 'Boss',
    title: 'BOSS: Clean Arch + Repository Flow',
    subtitle: 'God-Activity Titan ko harao: UI → VM → Repo → API',
    xp: 280,
    durationMin: 12,
    story: '⚔️ FINAL BOSS: God-Activity Titan ne 3000 lines ka single Activity file banaya hai! Clean Architecture layers se use tukdon me tod do!',
    concepts: [
      {
        heading: 'Clean Architecture Dependency Rule',
        explanation: 'Layers: **UI (Compose)** → **ViewModel** → **UseCase (Domain)** → **Repository Interface** ← **Data (Retrofit/Firebase/Room)**. Domain layer Android SDK se 100% independent hoti hai!',
        code: `class GetUserUseCase(private val repo: UserRepository) {
    suspend operator fun invoke(id: String): Result<User> =
        repo.getUser(id)
}`,
      },
    ],
    challenge: {
      title: 'Final Boss: Create Clean UseCase',
      prompt: '`GetOrdersUseCase` banao jo constructor me `OrderRepository` inject kare aur `suspend operator fun invoke()` se `repo.fetchOrders()` return kare.',
      starterCode: `class GetOrdersUseCase(private val repo: OrderRepository) {
    // suspend operator fun invoke() banao
}`,
      solutionCode: `class GetOrdersUseCase(private val repo: OrderRepository) {
    suspend operator fun invoke(): List<Order> {
        return repo.fetchOrders()
    }
}`,
      hints: [
        '`operator fun invoke()` lagane se UseCase ko function ki tarah `getOrdersUseCase()` call kar sakte ho!',
        'Andar `return repo.fetchOrders()` likho.',
      ],
      rules: [
        {
          pattern: 'suspend\\s+operator\\s+fun\\s+invoke',
          mustExist: true,
          errorTitle: '`suspend operator fun invoke` missing hai',
          errorHint: 'Clean Architecture UseCase me `suspend operator fun invoke()` use karna industry standard hai.',
        },
        {
          pattern: 'repo\\.fetchOrders\\s*\\(\\s*\\)',
          mustExist: true,
          errorTitle: '`repo.fetchOrders()` call missing hai',
          errorHint: 'Repository interface delegate karne ke liye `return repo.fetchOrders()` call karo.',
        },
      ],
      successMessage: 'FINAL BOSS DEFEATED! 🏆 Tumne poora Kotlin + Compose + Retrofit + Arch Sanctuary jeet liya!',
    },
    quickCheck: [
      {
        question: 'Clean Architecture me Domain layer kisko import nahi kar sakti?',
        options: ['Kotlin stdlib', 'Android framework classes (Context, View, Retrofit DTO)', 'Domain entities', 'Repository interfaces'],
        correctIndex: 1,
        explanation: 'Domain layer pure Kotlin hoti hai — isse business logic easily reusable aur fast unit-testable rehta hai.',
      },
    ],
  },
];
