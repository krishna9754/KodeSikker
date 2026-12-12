import type { UiLanguage } from '../types';

export interface ExplainedItem {
  term: string;
  what: string;
  why: string;
}

interface GlossaryEntry {
  id: string;
  term: string;
  match: RegExp;
  what: Record<'hinglish' | 'en' | 'hi', string>;
  why: Record<'hinglish' | 'en' | 'hi', string>;
}

const HEADER_LABELS: Record<
  UiLanguage,
  {
    title: string;
    whatLabel: string;
    whyLabel: string;
    showBtn: string;
    hideBtn: string;
  }
> = {
  hinglish: {
    title: 'Concept Breakdown (Kya & Kyu Use Karein?)',
    whatLabel: 'Kya karta hai',
    whyLabel: 'Kyu use karein',
    showBtn: 'Explain Concepts',
    hideBtn: 'Hide Breakdown',
  },
  en: {
    title: 'Concept Breakdown (What & Why?)',
    whatLabel: 'What it does',
    whyLabel: 'Why use it',
    showBtn: 'Explain Concepts',
    hideBtn: 'Hide Breakdown',
  },
  hi: {
    title: 'कॉन्सेप्ट ब्रेकडाउन (क्या और क्यों उपयोग करें?)',
    whatLabel: 'क्या करता है',
    whyLabel: 'क्यों उपयोग करें',
    showBtn: 'कॉन्सेप्ट समझें',
    hideBtn: 'ब्रेकडाउन छुपाएं',
  },
  ta: {
    title: 'கருத்து விளக்கம் (என்ன & ஏன்?)',
    whatLabel: 'என்ன செய்கிறது',
    whyLabel: 'ஏன் பயன்படுத்த வேண்டும்',
    showBtn: 'விளக்கம் காட்டு',
    hideBtn: 'மறை',
  },
  te: {
    title: 'కాన్సెప్ట్ వివరణ (ఏమిటి & ఎందుకు?)',
    whatLabel: 'ఏమి చేస్తుంది',
    whyLabel: 'ఎందుకు వాడాలి',
    showBtn: 'వివరణ చూడు',
    hideBtn: 'దాచు',
  },
  kn: {
    title: 'ಕಾನ್ಸೆಪ್ಟ್ ವಿವರಣೆ (ಏನು & ಏಕೆ?)',
    whatLabel: 'ಏನು ಮಾಡುತ್ತದೆ',
    whyLabel: 'ಏಕೆ ಬಳಸಬೇಕು',
    showBtn: 'ವಿವರಣೆ ನೋಡಿ',
    hideBtn: 'ಮರೆಮಾಡಿ',
  },
  bn: {
    title: 'কনসেপ্ট ব্রেকডাউন (কী ও কেন?)',
    whatLabel: 'কী করে',
    whyLabel: 'কেন ব্যবহার করবেন',
    showBtn: 'ব্যাখ্যা দেখুন',
    hideBtn: 'লুকান',
  },
};

export function getBreakdownLabels(uiLang?: UiLanguage) {
  return HEADER_LABELS[uiLang ?? 'hinglish'] ?? HEADER_LABELS.hinglish;
}

const GLOSSARY: GlossaryEntry[] = [
  // Kotlin & Android Core
  {
    id: 'kt-dataclass',
    term: 'data class',
    match: /\bdata\s+class\b/,
    what: {
      hinglish: 'Pure data hold karne wali special Kotlin class jo equals(), hashCode(), toString() aur copy() automatically banati hai.',
      en: 'A special Kotlin class for holding data that auto-generates equals(), hashCode(), toString(), and copy().',
      hi: 'डेटा रखने के लिए विशेष Kotlin क्लास जो equals(), hashCode(), toString() और copy() स्वतः बनाती है।',
    },
    why: {
      hinglish: '80 lines ka Java POJO boilerplate hat jata hai aur Compose / MVVM state updates copy() se bug-free rehte hain.',
      en: 'Eliminates boilerplate and enables safe immutable state updates via copy() in Compose & MVVM.',
      hi: 'अनावश्यक कोड हटता है और copy() से Compose/MVVM स्टेट सुरक्षित रूप से अपडेट होती है।',
    },
  },
  {
    id: 'col-filter',
    term: '.filter { ... }',
    match: /\.filter\s*[({]/,
    what: {
      hinglish: 'List me se sirf un items ko chhaant kar naya list banata hai jinke liye condition TRUE hoti hai.',
      en: 'Selects only the elements matching a condition and returns a new list without modifying the original.',
      hi: 'लिस्ट में से केवल उन्हीं तत्वों को चुनकर नई लिस्ट बनाता है जिनके लिए शर्त सही (true) होती है।',
    },
    why: {
      hinglish: 'Manual for-loop aur if-check likhne se code clean, readable aur accidental mutation se safe rehta hai.',
      en: 'Much cleaner, more readable, and safer than manual loops because it avoids mutating the original list.',
      hi: 'मैन्युअल लूप की तुलना में कोड छोटा, साफ और बग-मुक्त बनता है।',
    },
  },
  {
    id: 'col-map',
    term: '.map { ... }',
    match: /\.map\s*[({]/,
    what: {
      hinglish: 'Har ek item ko kisi dusre shape/value me transform karke same length ka naya list banata hai (jaise User object → String name).',
      en: 'Transforms every element in a list into a new form (e.g., User object → user.name string) and returns a new list.',
      hi: 'लिस्ट के हर तत्व को नए रूप में बदलकर नई लिस्ट बनाता है (जैसे User ऑब्जेक्ट → केवल नाम)।',
    },
    why: {
      hinglish: 'Filter ke baad chain karne se step-by-step data pipeline banti hai jo production code aur interviews me standard hai.',
      en: 'Chaining after filter() creates expressive, immutable data pipelines used everywhere in production code.',
      hi: 'filter() के साथ जोड़कर लिखने से डेटा ट्रांसफॉर्मेशन बेहद आसान और पठनीय हो जाता है।',
    },
  },
  {
    id: 'kt-elvis',
    term: '?: (Elvis Operator)',
    match: /\?:/,
    what: {
      hinglish: 'Agar left side ki value null ho to right side wali default value return karta hai.',
      en: 'Returns the left-hand value if non-null, otherwise returns the right-hand fallback value.',
      hi: 'यदि बाईं ओर का मान null हो तो दाईं ओर का डिफ़ॉल्ट मान लौटाता है।',
    },
    why: {
      hinglish: 'NullPointerException (NPE) app crashes ko 100% rokta hai bina lambe if-else block likhe.',
      en: 'Prevents NullPointerException crashes concisely without verbose null-check if/else blocks.',
      hi: 'लंबे if-else लिखे बिना NullPointerException क्रैश को पूरी तरह रोकता है।',
    },
  },
  {
    id: 'kt-sealed',
    term: 'sealed class / interface',
    match: /\bsealed\s+(class|interface)\b/,
    what: {
      hinglish: 'Aisi class hierarchy jiske saare possible subclasses compile-time par fixed aur known hote hain (Loading, Success, Error).',
      en: 'A restricted class hierarchy where all subclasses are known at compile time (ideal for UiState).',
      hi: 'एक सीमित क्लास संरचना जिसमें सभी संभावित स्थितियाँ (Loading, Success, Error) तय होती हैं।',
    },
    why: {
      hinglish: 'when() expression me koi case miss ho jaye to compiler turant error de deta hai — runtime surprise zero!',
      en: 'Forces exhaustive when() handling at compile time, preventing impossible UI states.',
      hi: 'when() में कोई भी केस छूटने पर कंपाइलर तुरंत एरर बता देता है।',
    },
  },
  {
    id: 'kt-suspend',
    term: 'suspend / withContext(Dispatchers.IO)',
    match: /\bsuspend\b|withContext\s*\(\s*Dispatchers\.IO/,
    what: {
      hinglish: 'Function ko non-blocking banata hai aur heavy API/DB kaam ko background IO thread par chalata hai.',
      en: 'Makes async functions pause without blocking threads and offloads I/O work to background threads.',
      hi: 'नेटवर्क या डेटाबेस के भारी काम को बैकग्राउंड थ्रेड पर बिना UI फ्रीज़ किए चलाता है।',
    },
    why: {
      hinglish: 'Main Thread freeze hone (ANR crash) se app ko bachata hai aur callback hell khatam karta hai.',
      en: 'Prevents Main Thread ANR freezes while keeping async code readable like sequential code.',
      hi: 'ऐप हैंग (ANR क्रैश) को रोकता है और कोड को सीधा व आसान रखता है।',
    },
  },

  // Jetpack Compose
  {
    id: 'jc-composable',
    term: '@Composable',
    match: /@Composable/,
    what: {
      hinglish: 'Compose compiler ko batata hai ki yeh Kotlin function ek UI component describe karta hai.',
      en: 'Marks a Kotlin function so the Compose compiler can turn it into reactive UI.',
      hi: 'Compose कंपाइलर को बताता है कि यह फ़ंक्शन स्क्रीन का UI बनाता है।',
    },
    why: {
      hinglish: 'XML aur findViewById() ki zaroorat khatam — UI direct Kotlin code aur state se sync hoti hai.',
      en: 'Replaces XML layouts and findViewById() with declarative, reactive Kotlin UI.',
      hi: 'XML के बिना सीधे Kotlin से आधुनिक और रिएक्टिव UI बनती है।',
    },
  },
  {
    id: 'jc-modifier',
    term: 'Modifier.padding(...)',
    match: /Modifier\./,
    what: {
      hinglish: 'UI element ka size, spacing, background, click aur layout behavior decorate karta hai.',
      en: 'Chains styling, sizing, spacing, and interaction behavior onto a composable.',
      hi: 'UI तत्व की पैडिंग, साइज़, रंग और क्लिक व्यवहार को नियंत्रित करता है।',
    },
    why: {
      hinglish: 'Order-sensitive aur reusable — har composable ko bina duplicate styles ke customize kar sakte ho.',
      en: 'Keeps layout styling composable, predictable, and reusable across screens.',
      hi: 'लेआउट को साफ, दोहराने योग्य और आसानी से बदलने लायक बनाता है।',
    },
  },
  {
    id: 'jc-remember',
    term: 'remember { mutableStateOf(...) }',
    match: /remember\s*\{|mutableStateOf/,
    what: {
      hinglish: 'State value ko hold karta hai aur value change hote hi Compose UI ko automatically redraw (recompose) karta hai.',
      en: 'Stores observable state across recompositions and triggers automatic UI updates when changed.',
      hi: 'स्टेट को याद रखता है और मान बदलते ही स्क्रीन को अपने आप अपडेट (recompose) करता है।',
    },
    why: {
      hinglish: 'Normal variable badalne par Compose UI update nahi hoti — remember + mutableStateOf us bug ko fix karta hai.',
      en: 'Without it, local variables reset every recomposition and UI never updates.',
      hi: 'सामान्य वेरिएबल बदलने पर UI अपडेट नहीं होती; यह उस समस्या को हल करता है।',
    },
  },
  {
    id: 'jc-lazy',
    term: 'LazyColumn & key = { ... }',
    match: /LazyColumn/,
    what: {
      hinglish: 'Badi list ke sirf screen par visible items render karta hai, aur key har item ko uniquely identify karti hai.',
      en: 'Renders only visible items in a scrollable list, using keys to track item identity.',
      hi: 'लंबी लिस्ट में केवल स्क्रीन पर दिखने वाले आइटम ही रेंडर करता है।',
    },
    why: {
      hinglish: 'Column saare items ek sath render karke lag karta hai — LazyColumn 60 FPS smooth scrolling deta hai.',
      en: 'Prevents UI lag and unnecessary recompositions on large dynamic lists.',
      hi: 'बड़ी लिस्ट में हैंग/लैग रोकता है और स्मूथ स्क्रॉलिंग देता है।',
    },
  },
  {
    id: 'jc-launched',
    term: 'LaunchedEffect(key)',
    match: /LaunchedEffect/,
    what: {
      hinglish: 'Coroutine side-effect ko safely tabhi chalata hai jab composable enter ho ya key badle.',
      en: 'Runs a coroutine side-effect safely once on enter or whenever its key changes.',
      hi: 'API कॉल या साइड-इफ़ेक्ट को केवल एक बार या key बदलने पर सुरक्षित रूप से चलाता है।',
    },
    why: {
      hinglish: 'Direct body me API call rakhne se har recomposition par 100 calls fire hongi — LaunchedEffect use rokta hai.',
      en: 'Stops infinite API loops caused by running side-effects directly inside composable bodies.',
      hi: 'हर रीकंपोज़िशन पर बार-बार API कॉल होने की समस्या रोकता है।',
    },
  },

  // Retrofit & Architecture
  {
    id: 'rf-get',
    term: '@GET / @Query',
    match: /@GET|@Query/,
    what: {
      hinglish: 'HTTP GET endpoint path aur URL query parameters (?city=Delhi) declaratively define karta hai.',
      en: 'Declaratively defines HTTP GET endpoints and URL query parameters for Retrofit.',
      hi: 'HTTP GET API एंडपॉइंट और URL पैरामीटर को साफ रूप से परिभाषित करता है।',
    },
    why: {
      hinglish: 'Manual URL string concat aur parsing bugs khatam — type-safe networking milti hai.',
      en: 'Eliminates brittle manual URL concatenation and keeps network contracts type-safe.',
      hi: 'मैन्युअल URL जोड़ने की गलतियाँ खत्म होती हैं और टाइप-सेफ API कॉल मिलती है।',
    },
  },
  {
    id: 'rf-builder',
    term: 'baseUrl("/") & ConverterFactory',
    match: /baseUrl|addConverterFactory/,
    what: {
      hinglish: 'Retrofit ka root server URL aur JSON → Kotlin object converter (Gson/Moshi) configure karta hai.',
      en: 'Configures the root API URL (must end with /) and JSON-to-object converter.',
      hi: 'मुख्य सर्वर URL (अंत में / आवश्यक) और JSON को Kotlin ऑब्जेक्ट में बदलने वाला कन्वर्टर सेट करता है।',
    },
    why: {
      hinglish: 'Trailing slash miss hone par crash hota hai aur ConverterFactory ke bina JSON parse nahi ho sakta.',
      en: 'Missing trailing slash throws IllegalArgumentException; converter parses raw JSON automatically.',
      hi: 'अंत में / न होने पर ऐप क्रैश होती है; कन्वर्टर स्वतः JSON पार्स करता है।',
    },
  },
  {
    id: 'rf-interceptor',
    term: 'OkHttp Interceptor & chain.proceed()',
    match: /Interceptor|chain\.proceed/,
    what: {
      hinglish: 'Har HTTP request ko server jaane se pehle intercept karke Auth token/headers attach karta hai.',
      en: 'Intercepts outgoing HTTP requests globally to attach headers like Bearer tokens.',
      hi: 'हर API रिक्वेस्ट में अपने आप ऑथेंटिकेशन टोकन या हेडर जोड़ता है।',
    },
    why: {
      hinglish: '50 endpoints me header copy-paste nahi karna padta — ek central jagah se token manage hota hai.',
      en: 'Centralizes authentication and logging instead of duplicating headers across endpoints.',
      hi: 'हर फ़ंक्शन में हेडर बार-बार लिखने की जरूरत नहीं पड़ती।',
    },
  },
  {
    id: 'ar-stateflow',
    term: 'private MutableStateFlow + .asStateFlow()',
    match: /MutableStateFlow|asStateFlow/,
    what: {
      hinglish: 'State mutate karne ki power sirf ViewModel ke paas rakhta hai; UI ko read-only StateFlow milta hai.',
      en: 'Keeps state mutation private inside the ViewModel and exposes read-only StateFlow to UI.',
      hi: 'स्टेट बदलने का अधिकार केवल ViewModel को देता है और UI को केवल पढ़ने योग्य StateFlow।',
    },
    why: {
      hinglish: 'Unidirectional Data Flow (UDF) enforce hota hai — bugs trace karna easy aur app architecture clean rehta hai.',
      en: 'Enforces Unidirectional Data Flow and prevents random UI screens from corrupting state.',
      hi: 'बग्स ढूंढना आसान होता है और कोई भी स्क्रीन गलती से स्टेट नहीं बदल सकती।',
    },
  },
  {
    id: 'ar-invoke',
    term: 'operator fun invoke()',
    match: /operator\s+fun\s+invoke/,
    what: {
      hinglish: 'Class instance ko seedha function ki tarah `useCase()` call karne deta hai.',
      en: 'Lets a Clean Architecture UseCase instance be invoked like a plain function.',
      hi: 'क्लास ऑब्जेक्ट को सीधे फ़ंक्शन की तरह कॉल करने की सुविधा देता है।',
    },
    why: {
      hinglish: 'Clean Architecture me single-responsibility business logic ko concise aur readable banata hai.',
      en: 'Makes domain UseCases clean, focused, and ergonomic to test and call.',
      hi: 'Clean Architecture में बिज़नेस लॉजिक साफ और टेस्ट करने योग्य रहता है।',
    },
  },

  // Python / JS / TS / React / Next.js / Express / DSA / Systems / DB
  {
    id: 'py-comp',
    term: 'List Comprehension [x for x in ...]',
    match: /\[[^\]]*\bfor\b[^\]]*\bin\b/,
    what: {
      hinglish: 'Ek hi line me loop + filter + transform karke nayi Python list banata hai.',
      en: 'Creates a new Python list by combining loop, filter, and transform in one readable line.',
      hi: 'एक ही लाइन में लूप, फ़िल्टर और बदलाव करके नई लिस्ट बनाता है।',
    },
    why: {
      hinglish: 'Normal loop se faster, shorter aur idiomatic Python style hai.',
      en: 'Faster, shorter, and more idiomatic than appending inside a verbose for-loop.',
      hi: 'साधारण लूप से तेज़, छोटा और अधिक Pythonic तरीका है।',
    },
  },
  {
    id: 'py-async',
    term: 'async def / await asyncio.sleep',
    match: /async\s+def|asyncio\.sleep/,
    what: {
      hinglish: 'Non-blocking coroutine banata hai jo I/O wait ke dauran dusre tasks ko chalne deta hai.',
      en: 'Defines non-blocking async coroutines so the event loop handles concurrent requests.',
      hi: 'नॉन-ब्लॉकिंग असिंक्रोनस फ़ंक्शन बनाता है जो सर्वर को फ्रीज़ नहीं होने देता।',
    },
    why: {
      hinglish: 'time.sleep() poora server block kar deta hai — asyncio high concurrency deta hai.',
      en: 'Prevents freezing the server event loop during network or database waits.',
      hi: 'time.sleep() के विपरीत, यह बाकी यूज़र रिक्वेस्ट को ब्लॉक नहीं करता।',
    },
  },
  {
    id: 'js-async-try',
    term: 'try / catch & async/await',
    match: /\btry\s*\{[\s\S]*\bcatch\b/,
    what: {
      hinglish: 'Risky network/runtime errors ko safely pakad kar app crash hone se bachata hai.',
      en: 'Catches runtime or network errors gracefully so your app does not crash.',
      hi: 'नेटवर्क या रनटाइम एरर को सुरक्षित रूप से संभालकर ऐप क्रैश रोकता है।',
    },
    why: {
      hinglish: 'Internet band ya server 500 hone par user ko clear error message milta hai.',
      en: 'Turns sudden crashes into friendly, recoverable error states.',
      hi: 'सर्वर एरर होने पर यूज़र को सही संदेश दिखाने के लिए ज़रूरी है।',
    },
  },
  {
    id: 'ts-generics',
    term: 'Generics <T>',
    match: /<\s*T\s*>/,
    what: {
      hinglish: 'Ek hi reusable function/interface ko multiple types ke saath type-safe chalane deta hai.',
      en: 'Lets a single function or interface stay fully type-safe across many data types.',
      hi: 'एक ही फ़ंक्शन या इंटरफ़ेस को अलग-अलग डेटा टाइप के साथ सुरक्षित बनाता है।',
    },
    why: {
      hinglish: 'Code duplication aur unsafe `any` type dono khatam ho jate hain.',
      en: 'Eliminates duplicated types and avoids losing safety with `any`.',
      hi: 'कोड दोहराव और असुरक्षित `any` दोनों से बचाता है।',
    },
  },
  {
    id: 'nx-directives',
    term: '"use client" / "use server"',
    match: /["']use (client|server)["']/,
    what: {
      hinglish: 'Next.js App Router ko batata hai ki file browser par run hogi ya securely server par.',
      en: 'Declares whether a Next.js module runs interactively on the client or securely on the server.',
      hi: 'Next.js को बताता है कि कोड ब्राउज़र पर चलेगा या सुरक्षित रूप से सर्वर पर।',
    },
    why: {
      hinglish: 'JavaScript bundle chhota rakhta hai aur DB secrets ko client browser se door rakhta hai.',
      en: 'Keeps browser JS bundles tiny and protects server secrets/database code.',
      hi: 'ब्राउज़र बंडल छोटा रहता है और सर्वर सीक्रेट्स सुरक्षित रहते हैं।',
    },
  },
  {
    id: 'rc-hooks',
    term: 'useState / useEffect / useMemo',
    match: /\b(useState|useEffect|useMemo)\b/,
    what: {
      hinglish: 'React components me state, side-effects (with cleanup), aur cached calculations manage karte hain.',
      en: 'Manages reactive state, lifecycle side-effects/cleanup, and memoized calculations in React.',
      hi: 'React में स्टेट, साइड-इफ़ेक्ट्स/क्लीनअप और तेज़ कैलकुलेशन संभालते हैं।',
    },
    why: {
      hinglish: 'Memory leaks, stale renders aur slow UI updates ko rokte hain.',
      en: 'Prevents memory leaks, missed updates, and wasteful re-computations.',
      hi: 'मेमोरी लीक और धीमे रेंडर से ऐप को बचाते हैं।',
    },
  },
  {
    id: 'ex-next',
    term: 'Middleware next() / Error Handler',
    match: /\bnext\s*\(/,
    what: {
      hinglish: 'Express request ko agle middleware/route tak ya global error handler (next(err)) tak pass karta hai.',
      en: 'Advances an Express request to the next handler or forwards errors with next(err).',
      hi: 'Express रिक्वेस्ट को अगले हैंडलर या ग्लोबल एरर हैंडलर तक भेजता है।',
    },
    why: {
      hinglish: 'Iske bina request forever hang ho jati hai ya unhandled error server crash kar deta hai.',
      en: 'Without it, requests hang indefinitely or crash the server on async failures.',
      hi: 'इसके बिना रिक्वेस्ट लटक जाती है या सर्वर क्रैश हो सकता है।',
    },
  },
  {
    id: 'dsa-map',
    term: 'Map / HashMap / Memoization',
    match: /\b(HashMap|new\s+Map|memo)\b/,
    what: {
      hinglish: 'Key-value pairs ko average O(1) instant speed par store aur lookup karta hai.',
      en: 'Stores and retrieves key-value pairs or cached subproblems in average O(1) time.',
      hi: 'डेटा या पुराने परिणामों को लगभग O(1) समय में खोजता और सुरक्षित रखता है।',
    },
    why: {
      hinglish: 'Slow O(n²) / O(2ⁿ) solutions ko interview-winning O(n) fast solutions me badal deta hai!',
      en: 'Turns slow O(n²) loops or exponential recursion into fast O(n) algorithms.',
      hi: 'धीमे O(n²) कोड को तेज़ O(n) एल्गोरिथ्म में बदल देता है।',
    },
  },
  {
    id: 'sql-join',
    term: 'JOIN / GROUP BY / HAVING / BEGIN-COMMIT',
    match: /\b(JOIN|GROUP\s+BY|HAVING|COMMIT)\b/i,
    what: {
      hinglish: 'Tables ko safely jodne, analytics aggregate karne aur atomic transactions commit karne ke SQL clauses.',
      en: 'Core SQL clauses to relate normalized tables, aggregate stats, and ensure atomic writes.',
      hi: 'टेबल्स जोड़ने, डेटा का विश्लेषण करने और सुरक्षित लेनदेन (transaction) के लिए SQL कमांड।',
    },
    why: {
      hinglish: 'Data duplication kam hota hai, dashboards fast bante hain aur partial crash corruption rukta hai.',
      en: 'Eliminates data duplication, powers analytics, and prevents half-written database corruption.',
      hi: 'डेटा सुरक्षित, तेज़ और बिना दोहराव के रहता है।',
    },
  },
  {
    id: 'sys-safety',
    term: 'Safe Memory / Concurrency Guard',
    match: /\b(snprintf|make_unique|WaitGroup|let\s+mut|guard\s+let|Optional|free\s*\()\b/,
    what: {
      hinglish: 'Memory leaks, buffer overflows, race conditions aur null crashes ko rokne wala built-in safety pattern.',
      en: 'Language-level safety guard preventing leaks, overflows, race conditions, or null crashes.',
      hi: 'मेमोरी लीक, बफ़र ओवरफ़्लो और नल क्रैश रोकने का सुरक्षित पैटर्न।',
    },
    why: {
      hinglish: 'Production apps me security vulnerabilities aur random crashes rokne ke liye compulsory hai.',
      en: 'Essential for building secure, crash-free production software.',
      hi: 'प्रोडक्शन सॉफ़्टवेयर को सुरक्षित और स्थिर रखने के लिए अत्यंत आवश्यक है।',
    },
  },
];

export function explainQuestConcepts(
  solutionCode: string,
  prompt: string,
  uiLang?: UiLanguage
): ExplainedItem[] {
  const combined = `${prompt}\n${solutionCode}`;
  const bucket: 'hinglish' | 'en' | 'hi' =
    uiLang === 'en' ? 'en' : uiLang === 'hi' ? 'hi' : 'hinglish';

  const matches: ExplainedItem[] = [];
  for (const entry of GLOSSARY) {
    if (entry.match.test(combined)) {
      matches.push({
        term: entry.term,
        what: entry.what[bucket],
        why: entry.why[bucket],
      });
    }
    if (matches.length >= 4) break;
  }

  // Always guarantee at least 1 helpful explanation even on custom/short quests
  if (matches.length === 0) {
    matches.push({
      term: 'Core Syntax & Best Practice',
      what:
        bucket === 'en'
          ? 'This mission practices the exact idiomatic syntax used in real production apps for this language.'
          : bucket === 'hi'
          ? 'यह मिशन वास्तविक प्रोडक्शन ऐप्स में उपयोग होने वाले सटीक सिंटैक्स का अभ्यास कराता है।'
          : 'Yeh mission real company projects me use hone wale exact clean syntax aur pattern ki practice karata hai.',
      why:
        bucket === 'en'
          ? 'Clean, readable patterns prevent bugs and help you stand out in technical interviews.'
          : bucket === 'hi'
          ? 'साफ और मानक कोड बग्स रोकता है और इंटरव्यू में अलग पहचान दिलाता है।'
          : 'Clean patterns se bugs kam hote hain aur technical interviews me strong impression banta hai!',
    });
  }

  return matches;
}
