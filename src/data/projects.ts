import type { ProjectMission } from '../types';

export const PROJECT_MISSIONS: ProjectMission[] = [
  // ==================== BEGINNER LEVEL ====================
  {
    id: 'proj-beg-notes',
    tier: 'Beginner',
    title: 'QuickNotes Firebase App',
    subtitle: 'Kotlin + Jetpack Compose + Firebase Auth & Firestore (Beginner)',
    duration: '1-2 Days',
    xpTotal: 400,
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase Auth', 'Cloud Firestore'],
    architectureFlow: ['Compose Screen', 'NotesViewModel (StateFlow)', 'NotesRepository', 'Firebase Firestore'],
    folderStructure: `app/src/main/java/com/kodesikker/notes/
├── data/
│   ├── model/Note.kt
│   └── NotesRepository.kt
├── ui/
│   ├── NotesViewModel.kt
│   ├── NotesScreen.kt
│   └── components/NoteCard.kt
└── MainActivity.kt`,
    interviewPitch: 'Built a real-time cloud notes app with Kotlin, Jetpack Compose, and Firebase Firestore using MVVM + callbackFlow so updates sync instantly without memory leaks.',
    steps: [
      {
        id: 'pn-1',
        title: 'Define Firestore Data Model',
        description: 'Default values zaroor do — Firestore deserialization ke liye no-arg constructor chahiye hota hai!',
        fileName: 'Note.kt',
        xp: 80,
        commonMistake: 'Agar default values (`= ""`) nahi doge to Firestore crash karega: `does not define a no-argument constructor`.',
        code: `data class Note(
    val id: String = "",
    val title: String = "",
    val content: String = "",
    val userId: String = "",
    val createdAt: Long = System.currentTimeMillis()
)`,
      },
      {
        id: 'pn-2',
        title: 'Stream Notes with callbackFlow',
        description: 'Firestore snapshot listener ko Kotlin `Flow` me convert karo aur `awaitClose` se cleanup karo.',
        fileName: 'NotesRepository.kt',
        xp: 120,
        commonMistake: '`awaitClose { listener.remove() }` bhool gaye to app close/navigate ke baad bhi Firestore read billing & memory leak chalte rahenge!',
        code: `fun observeNotes(uid: String): Flow<List<Note>> = callbackFlow {
    val listener = db.collection("notes")
        .whereEqualTo("userId", uid)
        .addSnapshotListener { snap, error ->
            if (error != null) { close(error); return@addSnapshotListener }
            val list = snap?.toObjects(Note::class.java).orEmpty()
            trySend(list)
        }
    awaitClose { listener.remove() }
}`,
      },
      {
        id: 'pn-3',
        title: 'Expose UiState from ViewModel',
        description: 'StateFlow ke through UI ko Loading / Success / Error state bhejo.',
        fileName: 'NotesViewModel.kt',
        xp: 100,
        commonMistake: 'UI me direct `FirebaseFirestore.getInstance()` call mat karo — ViewModel/Repository separation rakho.',
        code: `class NotesViewModel(private val repo: NotesRepository) : ViewModel() {
    val notes: StateFlow<List<Note>> = repo.observeNotes(uid)
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())
}`,
      },
      {
        id: 'pn-4',
        title: 'Render in Compose LazyColumn',
        description: '`collectAsStateWithLifecycle()` se battery-friendly real-time rendering karo.',
        fileName: 'NotesScreen.kt',
        xp: 100,
        commonMistake: '`collectAsState()` background me bhi collect karta rehta hai — hamesha `collectAsStateWithLifecycle()` prefer karo.',
        code: `@Composable
fun NotesScreen(viewModel: NotesViewModel) {
    val notes by viewModel.notes.collectAsStateWithLifecycle()
    LazyColumn {
        items(notes, key = { it.id }) { note ->
            NoteCard(note)
        }
    }
}`,
      },
    ],
  },
  {
    id: 'proj-beg-weather',
    tier: 'Beginner',
    title: 'SkyPulse Weather App',
    subtitle: 'Retrofit + Coroutines + MVVM + Sealed UiState',
    duration: '2 Days',
    xpTotal: 380,
    stack: ['Kotlin', 'Retrofit', 'Gson', 'MVVM', 'Jetpack Compose'],
    architectureFlow: ['WeatherScreen', 'WeatherViewModel', 'WeatherRepository', 'Retrofit API'],
    folderStructure: `app/src/main/java/com/kodesikker/weather/
├── data/
│   ├── remote/WeatherApi.kt
│   └── remote/WeatherDto.kt
├── ui/
│   ├── WeatherUiState.kt
│   ├── WeatherViewModel.kt
│   └── WeatherScreen.kt
└── di/NetworkModule.kt`,
    interviewPitch: 'Created a weather forecast native Android app using Retrofit + Coroutines with proper IOException/HttpException handling and exhaustive Sealed Interface UiState.',
    steps: [
      {
        id: 'pw-1',
        title: 'Create Retrofit Endpoint',
        description: 'OpenWeather-style `@GET` suspend endpoint banao.',
        fileName: 'WeatherApi.kt',
        xp: 90,
        commonMistake: 'API key ko GitHub repo me commit mat karo — `local.properties` + `BuildConfig` use karo!',
        code: `interface WeatherApi {
    @GET("data/2.5/weather")
    suspend fun getCityWeather(
        @Query("q") city: String,
        @Query("units") units: String = "metric",
        @Query("appid") apiKey: String
    ): WeatherDto
}`,
      },
      {
        id: 'pw-2',
        title: 'Define Sealed UiState',
        description: 'Impossible UI states eliminate karne ke liye `sealed interface` use karo.',
        fileName: 'WeatherUiState.kt',
        xp: 90,
        commonMistake: '`isLoading`, `isError`, aur `data` alag-alag booleans rakhne se ek sath spinner aur error dono dikh sakte hain!',
        code: `sealed interface WeatherUiState {
    data object Loading : WeatherUiState
    data class Success(val temp: Double, val city: String) : WeatherUiState
    data class Error(val message: String) : WeatherUiState
}`,
      },
      {
        id: 'pw-3',
        title: 'Safe Repository Call',
        description: 'Timeout aur 404 city-not-found errors gracefully handle karo.',
        fileName: 'WeatherViewModel.kt',
        xp: 100,
        commonMistake: '`CancellationException` ko kabhi catch karke swallow mat karo.',
        code: `fun searchCity(city: String) = viewModelScope.launch {
    _state.value = WeatherUiState.Loading
    try {
        val res = api.getCityWeather(city, apiKey = BuildConfig.API_KEY)
        _state.value = WeatherUiState.Success(res.main.temp, res.name)
    } catch (e: IOException) {
        _state.value = WeatherUiState.Error("No Internet Connection")
    } catch (e: HttpException) {
        _state.value = WeatherUiState.Error("City not found (\${e.code()})")
    }
}`,
      },
      {
        id: 'pw-4',
        title: 'Exhaustive `when` in Compose',
        description: 'Har state ke liye crisp animated Compose UI render karo.',
        fileName: 'WeatherScreen.kt',
        xp: 100,
        commonMistake: 'Hardcoded colors avoid karo — `MaterialTheme.colorScheme` use karo taaki Dark mode clean rahe.',
        code: `when (val ui = state) {
    WeatherUiState.Loading -> CircularProgressIndicator()
    is WeatherUiState.Success -> Text("\${ui.city}: \${ui.temp}°C")
    is WeatherUiState.Error -> Text(ui.message, color = Color.Red)
}`,
      },
    ],
  },

  // ==================== COMPANY LEVEL ====================
  {
    id: 'proj-comp-ecom',
    tier: 'Company Level',
    title: 'ShopPulse E-Commerce (Production Grade)',
    subtitle: 'Clean Arch + Hilt DI + Retrofit Interceptor + Firebase Auth/Cart',
    duration: '2 Weeks',
    xpTotal: 750,
    stack: ['Clean Arch', 'MVVM', 'Hilt DI', 'Retrofit', 'OkHttp', 'Firebase', 'Compose'],
    architectureFlow: ['Compose UI', 'ViewModel', 'UseCase (Domain)', 'Repository', 'Retrofit + Firestore + Cache'],
    folderStructure: `app/src/main/java/com/company/shoppulse/
├── core/network/ (AuthInterceptor, TokenAuthenticator)
├── domain/
│   ├── model/Product.kt
│   ├── repository/ProductRepository.kt
│   └── usecase/GetProductsUseCase.kt
├── data/
│   ├── remote/ShopApi.kt
│   ├── firebase/CartRemoteDataSource.kt
│   └── repository/ProductRepositoryImpl.kt
└── presentation/
    ├── home/HomeViewModel.kt
    └── cart/CartScreen.kt`,
    interviewPitch: 'Architected a multi-layer e-commerce Android app using Clean Architecture, Hilt DI, OkHttp JWT Interceptor/Authenticator, and real-time Firebase Cart synchronization with offline resilience.',
    steps: [
      {
        id: 'pe-1',
        title: 'Hilt Singleton Network + Auth Interceptor',
        description: 'Har API call me automatically Firebase ID Token ya JWT Bearer header inject karo.',
        fileName: 'NetworkModule.kt',
        xp: 180,
        commonMistake: 'LoggingInterceptor ko `Level.BODY` ke sath release build me chhodna serious security vulnerability hai!',
        code: `@Provides @Singleton
fun provideOkHttp(tokenStore: TokenStore): OkHttpClient =
    OkHttpClient.Builder()
        .addInterceptor { chain ->
            val req = chain.request().newBuilder()
                .addHeader("Authorization", "Bearer \${tokenStore.get()}")
                .build()
            chain.proceed(req)
        }
        .build()`,
      },
      {
        id: 'pe-2',
        title: 'Pure Domain UseCase Layer',
        description: 'Business rules (discount, sorting, validation) Android framework se alag rakho.',
        fileName: 'GetProductsUseCase.kt',
        xp: 170,
        commonMistake: 'UseCase me `Retrofit`, `Context`, ya `LiveData` import karna Clean Arch boundary tod deta hai.',
        code: `class GetProductsUseCase @Inject constructor(
    private val repository: ProductRepository
) {
    suspend operator fun invoke(category: String): Result<List<Product>> {
        return repository.getProducts(category)
    }
}`,
      },
      {
        id: 'pe-3',
        title: 'Firestore Security Rules & Cart Sync',
        description: 'Sirf authenticated owner hi apna cart read/write kar sake — production Firebase security!',
        fileName: 'firestore.rules',
        xp: 200,
        commonMistake: 'Company review me `allow read, write: if true` instant rejection hai!',
        code: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /carts/{userId}/items/{itemId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}`,
      },
      {
        id: 'pe-4',
        title: 'One-Shot UI Events via SharedFlow',
        description: 'Snackbar / Navigation jaise one-time events ko `StateFlow` me nahi, `Channel` / `SharedFlow` me rakho!',
        fileName: 'HomeViewModel.kt',
        xp: 200,
        commonMistake: 'Snackbar message ko `StateFlow` me rakhoge to screen rotate hone par Snackbar dobara pop ho jayega!',
        code: `private val _events = Channel<UiEvent>(Channel.BUFFERED)
val events = _events.receiveAsFlow()

fun onAddToCart(id: String) = viewModelScope.launch {
    repo.addToCart(id)
    _events.send(UiEvent.ShowSnackbar("Added to cart!"))
}`,
      },
    ],
  },
  {
    id: 'proj-comp-refactor',
    tier: 'Company Level',
    title: 'Legacy MVC/MVP → Modern MVVM Refactor',
    subtitle: 'Real company migration task: God Activity ko modular banao',
    duration: '1 Week',
    xpTotal: 600,
    stack: ['MVC → MVP → MVVM', 'Unit Testing', 'StateFlow', 'Coroutines', 'Repository'],
    architectureFlow: ['Legacy Activity (1200 LOC)', 'Extract MVP Contract', 'Migrate to MVVM ViewModel', 'Pure JUnit Tests'],
    folderStructure: `migration/
├── v1_mvc/OldOrdersActivity.kt   // Tightly coupled
├── v2_mvp/OrdersContract.kt      // Interface decoupled
├── v3_mvvm/OrdersViewModel.kt    // Lifecycle-safe StateFlow
└── test/OrdersViewModelTest.kt   // Fast JVM test`,
    interviewPitch: 'Led an incremental migration from a tightly coupled MVC Activity to modern MVVM + StateFlow, cutting Activity LOC by 70% and achieving 85% unit test coverage on business logic.',
    steps: [
      {
        id: 'pr-1',
        title: 'Audit God-Activity Smells',
        description: 'Identify API calls, DB queries, formatting logic aur UI state inside Activity.',
        fileName: 'AuditChecklist.md',
        xp: 120,
        commonMistake: 'Sab kuch ek hi PR me rewrite karna risky hota hai — incremental strangler pattern use karo!',
        code: `// SMELL: Activity doing networking + parsing + UI
class OldOrdersActivity : AppCompatActivity() {
    // 1. Retrofit direct call inside onCreate()
    // 2. Mutable global list
    // 3. Nested callbacks causing memory leak
}`,
      },
      {
        id: 'pr-2',
        title: 'Extract Repository & Fake for Tests',
        description: 'Interface ke piche data layer chhupao taaki bina real server ke test run ho.',
        fileName: 'OrdersRepository.kt',
        xp: 160,
        commonMistake: 'Concrete class inject karne se JUnit tests me Fake/Mock swap karna mushkil hota hai.',
        code: `interface OrdersRepository {
    suspend fun fetchOrders(): Result<List<Order>>
}`,
      },
      {
        id: 'pr-3',
        title: 'Replace Presenter with ViewModel + StateFlow',
        description: 'View interface boilerplate hatao aur reactive `StateFlow` expose karo.',
        fileName: 'OrdersViewModel.kt',
        xp: 160,
        commonMistake: 'ViewModel me `onDestroy()` manual detach logic likhne ki zaroorat nahi — `viewModelScope` auto-cancel karta hai!',
        code: `class OrdersViewModel(private val repo: OrdersRepository) : ViewModel() {
    private val _state = MutableStateFlow<OrdersUiState>(OrdersUiState.Loading)
    val state = _state.asStateFlow()
}`,
      },
      {
        id: 'pr-4',
        title: 'Write Fast JVM Unit Test',
        description: 'Verify loading → success transition under 50ms without an emulator!',
        fileName: 'OrdersViewModelTest.kt',
        xp: 160,
        commonMistake: '`Dispatchers.Main` ko test me `StandardTestDispatcher` se replace nahi karoge to `Module with the Main dispatcher had failed` error aayega.',
        code: `@Test
fun loadOrders_emitsSuccessState() = runTest {
    val vm = OrdersViewModel(FakeOrdersRepository())
    vm.loadOrders()
    advanceUntilIdle()
    assertTrue(vm.state.value is OrdersUiState.Success)
}`,
      },
    ],
  },

  // ==================== GAME DEVELOPMENT PROJECTS ====================
  {
    id: 'proj-game-dash',
    tier: 'Beginner',
    isGame: true,
    title: 'Droid Dash 2D Endless Runner Game',
    subtitle: 'Real playable Android 2D game: Jetpack Compose Canvas + Physics + Collision + High Score',
    duration: '3-4 Days',
    xpTotal: 550,
    stack: ['Kotlin', 'Jetpack Compose Canvas', 'Game Loop', 'Physics', 'Coroutines', 'DataStore / Firebase'],
    architectureFlow: ['Touch Input', 'GameLoop (withFrameNanos)', 'Physics & Collision', 'Compose Canvas Draw', 'High Score Save'],
    highlights: [
      '60 FPS smooth delta-time game loop bina Unity/heavy engine ke',
      'Gravity jump physics, moving obstacles & hitbox collision detection',
      'Score multiplier, sound effects & persistent High Score leaderboard',
    ],
    upgrades: [
      'Double-jump power-up & shield item add karo',
      'Firebase Firestore global top-10 leaderboard jodo',
      'Parallax neon city background layers animate karo',
    ],
    folderStructure: `app/src/main/java/com/kodesikker/droiddash/
├── engine/
│   ├── GameState.kt        // playerY, velocity, obstacles, score
│   ├── GameEngine.kt       // update(dt), jump(), checkCollision()
│   └── SoundManager.kt     // SoundPool jump & crash SFX
├── data/
│   └── ScoreStore.kt       // DataStore / Firebase leaderboard
└── ui/
    ├── GameCanvas.kt       // Compose Canvas rendering
    └── GameScreen.kt       // HUD, Pause, Game Over dialog`,
    interviewPitch: 'Built a 60 FPS 2D endless runner native Android game using pure Kotlin and Jetpack Compose Canvas driven by a frame-synced withFrameNanos delta-time loop, custom AABB collision detection, and persistent high-score storage.',
    steps: [
      {
        id: 'pg-1',
        title: 'Design Immutable GameState',
        description: 'Player position, vertical velocity, obstacles, score aur game status ek clean data class me rakho.',
        fileName: 'GameState.kt',
        xp: 120,
        commonMistake: 'Alag-alag mutable globals rakhne se Restart button dabane par purani game state leak ho jati hai!',
        code: `data class Obstacle(val x: Float, val width: Float, val height: Float)

data class GameState(
    val playerY: Float = 0f,
    val velocityY: Float = 0f,
    val obstacles: List<Obstacle> = emptyList(),
    val score: Int = 0,
    val isGameOver: Boolean = false
)`,
      },
      {
        id: 'pg-2',
        title: 'Build 60 FPS Delta-Time Game Loop',
        description: '`withFrameNanos` har screen refresh par exact `dt` (delta time) deta hai taaki 60Hz aur 120Hz phones par game speed SAME rahe!',
        fileName: 'GameLoop.kt',
        xp: 150,
        commonMistake: '`delay(16)` use karne se high-refresh phones par game lag ya inconsistent speed se chalti hai.',
        code: `LaunchedEffect(isPlaying) {
    var lastFrame = withFrameNanos { it }
    while (isPlaying && !state.isGameOver) {
        val now = withFrameNanos { it }
        val dt = ((now - lastFrame) / 1_000_000_000f).coerceAtMost(0.05f)
        lastFrame = now
        state = engine.step(state, dt)
    }
}`,
      },
      {
        id: 'pg-3',
        title: 'Gravity Physics & AABB Collision',
        description: 'Tap-to-jump velocity apply karo aur player rect vs obstacle rect overlap detect karo.',
        fileName: 'GameEngine.kt',
        xp: 140,
        commonMistake: 'Collision hitbox ko visual sprite se 10-15% chhota rakho — warna player ko "unfair hit" feel hota hai!',
        code: `fun checkHit(playerRect: Rect, obs: Obstacle, groundY: Float): Boolean {
    val obsRect = Rect(
        left = obs.x + 6f,
        top = groundY - obs.height + 6f,
        right = obs.x + obs.width - 6f,
        bottom = groundY
    )
    return playerRect.overlaps(obsRect)
}`,
      },
      {
        id: 'pg-4',
        title: 'Render Neon Runner on Compose Canvas',
        description: 'Draw ground line, glowing hero cube, obstacles aur tap gesture handler.',
        fileName: 'GameCanvas.kt',
        xp: 140,
        commonMistake: 'Canvas `onDraw` block ke andar heavy object allocations (`Paint`, `Path`) mat banao — frame drops aayenge!',
        code: `Canvas(
    modifier = Modifier
        .fillMaxSize()
        .pointerInput(Unit) {
            detectTapGestures { engine.jump() }
        }
) {
    drawRect(Color(0xFF00E5A0), topLeft = Offset(120f, state.playerY), size = Size(64f, 64f))
    state.obstacles.forEach { obs ->
        drawRect(Color(0xFFFF4D6A), topLeft = Offset(obs.x, size.height - obs.height), size = Size(obs.width, obs.height))
    }
}`,
      },
    ],
  },
  {
    id: 'proj-game-arena',
    tier: 'Company Level',
    isGame: true,
    title: 'CodeBattle Live Multiplayer Quiz Game',
    subtitle: 'Real-time 1v1 Coding Duel Game: Firebase Firestore + Matchmaking + Anti-Cheat Timer',
    duration: '1-2 Weeks',
    xpTotal: 800,
    stack: ['Kotlin / Compose', 'MVVM', 'Clean Arch', 'Firebase Firestore', 'StateFlow', 'Server Timestamp'],
    architectureFlow: ['Matchmaking Lobby', 'Room Listener (callbackFlow)', 'Server-Synced Timer', 'Score & Streak Engine', 'Global Leaderboard'],
    highlights: [
      'Real-time 1v1 room code system (joinRoom("KS-492"))',
      'Server-side timestamp se anti-cheat countdown validation',
      'Live opponent score bar, combo streaks & ELO rating calculation',
    ],
    upgrades: [
      'Friend invite deep-link (kodesikker://battle/KS-492) add karo',
      'Firebase Cloud Function se winner & ELO securely compute karo',
      'Replay mode add karo jahan galat answers dobara solve kar sakein',
    ],
    folderStructure: `app/src/main/java/com/kodesikker/battle/
├── domain/
│   ├── model/BattleRoom.kt
│   └── usecase/CalculateEloUseCase.kt
├── data/
│   ├── BattleRepositoryImpl.kt  // Firestore callbackFlow
│   └── RoomCodeGenerator.kt
└── presentation/
    ├── lobby/LobbyScreen.kt
    └── arena/BattleViewModel.kt`,
    interviewPitch: 'Engineered a real-time 1v1 multiplayer coding battle game using Kotlin, Jetpack Compose, and Firebase Firestore with callbackFlow room listeners, server-timestamp anti-cheat timers, and an ELO rating system.',
    steps: [
      {
        id: 'pb-1',
        title: 'Create Multiplayer Room Schema',
        description: 'Firestore document me players map, current question index, aur server `startedAt` timestamp store karo.',
        fileName: 'BattleRoom.kt',
        xp: 180,
        commonMistake: 'Client device clock (`System.currentTimeMillis()`) par timer trust karoge to user phone time change karke cheat kar sakta hai!',
        code: `data class BattleRoom(
    val roomId: String = "",
    val hostUid: String = "",
    val guestUid: String? = null,
    val status: String = "WAITING",
    val scores: Map<String, Int> = emptyMap(),
    val questionIds: List<String> = emptyList()
)`,
      },
      {
        id: 'pb-2',
        title: 'Real-Time Room Listener with callbackFlow',
        description: 'Dono players ko instant opponent score update dikhao aur screen leave hone par listener detach karo.',
        fileName: 'BattleRepositoryImpl.kt',
        xp: 220,
        commonMistake: '`awaitClose { reg.remove() }` miss kiya to duplicate listeners aur extra Firestore bill ban jayega!',
        code: `override fun observeRoom(roomId: String): Flow<BattleRoom> = callbackFlow {
    val reg = db.collection("battles").document(roomId)
        .addSnapshotListener { snap, err ->
            if (err != null) { close(err); return@addSnapshotListener }
            snap?.toObject(BattleRoom::class.java)?.let { trySend(it) }
        }
    awaitClose { reg.remove() }
}`,
      },
      {
        id: 'pb-3',
        title: 'Atomic Score Update Transaction',
        description: 'Jab dono players same millisecond me answer dein, Firestore transaction race condition prevent karta hai!',
        fileName: 'BattleRepositoryImpl.kt',
        xp: 200,
        commonMistake: 'Read → add → overwrite bina transaction ke karne se opponent ka score overwrite ho sakta hai!',
        code: `db.runTransaction { tx ->
    val ref = db.collection("battles").document(roomId)
    val current = tx.get(ref).getLong("scores.\$uid") ?: 0L
    tx.update(ref, "scores.\$uid", current + points)
}`,
      },
      {
        id: 'pb-4',
        title: 'Implement ELO Rating Calculator',
        description: 'Competitive games (Chess/Codeforces) jaisa fair ELO rating update pure Kotlin Domain layer me likho.',
        fileName: 'CalculateEloUseCase.kt',
        xp: 200,
        commonMistake: 'Hardcoded `+25 / -25` rank boring lagta hai — higher-rated player ko harane par bonus points milne chahiye!',
        code: `class CalculateEloUseCase {
    operator fun invoke(myRating: Int, oppRating: Int, won: Boolean, k: Int = 32): Int {
        val expected = 1.0 / (1.0 + Math.pow(10.0, (oppRating - myRating) / 400.0))
        val actual = if (won) 1.0 else 0.0
        return (myRating + k * (actual - expected)).toInt()
    }
}`,
      },
    ],
  },
];
