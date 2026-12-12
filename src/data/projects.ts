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
    folderStructure: `app/src/main/java/com/droidquest/notes/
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
    folderStructure: `app/src/main/java/com/droidquest/weather/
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
];
