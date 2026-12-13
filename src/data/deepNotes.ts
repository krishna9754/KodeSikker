import type { LanguageId } from '../types';

export interface DeepChapter {
  id: string;
  lang: LanguageId | 'all';
  stage: 'Zero (Absolute Beginner)' | 'Core Foundation' | 'Advanced Production';
  title: string;
  summary: string;
  summaryEn?: string;
  code: string;
  whatItDoes: string;
  whatItDoesEn?: string;
  whyUseIt: string;
  whyUseItEn?: string;
  mistakeToAvoid: string;
  mistakeToAvoidEn?: string;
}

export const DEEP_FOUNDATION_CHAPTERS: DeepChapter[] = [
  // ==================== KOTLIN / ANDROID ZERO-TO-HERO ====================
  {
    id: 'kt-zero-1', lang: 'android', stage: 'Zero (Absolute Beginner)',
    title: '0.1 Hello World & main() Entry Point',
    summary: 'Har Kotlin program `fun main()` se start hota hai — yeh computer ko batata hai ki execution kahan se shuru karni hai.',
    summaryEn: 'Every Kotlin program starts from `fun main()` — it tells the compiler exactly where execution begins.',
    code: `fun main() {\n    println("Namaste Kode Sikker!")\n}`,
    whatItDoes: '`println()` console screen par text print karke new line add karta hai.',
    whatItDoesEn: '`println()` prints text to the console followed by a newline.',
    whyUseIt: 'Sabse pehla step hai syntax, compiler aur output flow samajhne ke liye.',
    whyUseItEn: 'The essential first step to understand syntax, compilation, and program output.',
    mistakeToAvoid: 'Function naam `Main()` capital `M` mat likhna — Kotlin case-sensitive hai (`main()`).',
    mistakeToAvoidEn: 'Do not capitalize `Main()` — Kotlin is case-sensitive and requires `main()`.',
  },
  {
    id: 'kt-zero-2', lang: 'android', stage: 'Zero (Absolute Beginner)',
    title: '0.2 All Data Types (Int, Double, Boolean, Char, String)',
    summary: 'Variables me alag-alag tarah ka data store hota hai — numbers, decimals, true/false aur text.',
    summaryEn: 'Variables store different kinds of data — whole numbers, decimals, booleans, characters, and text.',
    code: `val age: Int = 21\nval rating: Double = 4.9\nval isPro: Boolean = true\nval grade: Char = 'A'\nval name: String = "Krishna"`,
    whatItDoes: 'Kotlin type-safe hai — har variable ka type fixed hota hai (ya compiler auto-infer karta hai).',
    whatItDoesEn: 'Kotlin is strictly type-safe — every variable has a known type checked at compile time.',
    whyUseIt: 'Galat type (jaise age me `"abc"`) compile time par hi pakda jata hai.',
    whyUseItEn: 'Type mismatches (like assigning `"abc"` to an `Int`) are caught before your app even runs.',
    mistakeToAvoid: '`Char` me single quotes `\'A\'` aur `String` me double quotes `"A"` use karo.',
    mistakeToAvoidEn: 'Use single quotes `\'A\'` for `Char` and double quotes `"A"` for `String`.',
  },
  {
    id: 'kt-zero-3', lang: 'android', stage: 'Zero (Absolute Beginner)',
    title: '0.3 Operators & Conditions (if / else / when)',
    summary: 'Program ko decision lene sikhana: user logged in hai ya nahi? Score pass hai ya fail?',
    code: `val score = 78\nval result = when {\n    score >= 90 -> "S+ Topper"\n    score >= 50 -> "Passed"\n    else -> "Try Again"\n}`,
    whatItDoes: '`if/else` aur `when` condition ke basis par alag code branch execute karte hain.',
    whyUseIt: '`when` nested `if-else-if` se 10x cleaner aur safer hai (especially Sealed classes ke sath).',
    mistakeToAvoid: 'Equality check karne ke liye `=` nahi, double equals `==` use karo!',
  },
  {
    id: 'kt-zero-4', lang: 'android', stage: 'Zero (Absolute Beginner)',
    title: '0.4 Loops (for, while, ranges & forEach)',
    summary: 'Ek hi kaam 10 ya 1000 baar repeat karna bina copy-paste ke!',
    code: `for (i in 1..5) {\n    println("Step $i")\n}\nvar tries = 3\nwhile (tries > 0) { tries-- }`,
    whatItDoes: '`1..5` inclusive range (1,2,3,4,5) par loop chalata hai; `until` last number exclude karta hai (`0 until size`).',
    whyUseIt: 'Lists, API items, animations aur retries sab loops par chalte hain.',
    mistakeToAvoid: '`while` loop me exit condition update karna mat bhoolna warna infinite loop app freeze kar dega!',
  },
  {
    id: 'kt-zero-5', lang: 'android', stage: 'Zero (Absolute Beginner)',
    title: '0.5 Functions, Default Args & Named Params',
    summary: 'Code ko reusable chhote blocks me todna jisse bug trace karna easy ho.',
    code: `fun greet(name: String, role: String = "Hero"): String {\n    return "Hi $name ($role)"\n}\nval msg = greet(role = "Dev", name = "Krishna")`,
    whatItDoes: 'Default values se optional parameters milte hain aur named args se call site super readable hoti hai.',
    whyUseIt: 'Java ke 5 overloaded constructors/functions ki zaroorat khatam ho jati hai!',
    mistakeToAvoid: 'Return type declare kiya ho (`: String`) to `return` likhna zaroori hai.',
  },
  {
    id: 'kt-zero-6', lang: 'android', stage: 'Core Foundation',
    title: '0.6 Collections: List, Set & Map (Immutable vs Mutable)',
    summary: 'Multiple items store karne ke 3 core containers — sahi container choose karna interview skill hai.',
    code: `val names = listOf("Aman", "Riya", "Aman")   // ordered, duplicates OK\nval unique = setOf(1, 2, 2, 3)               // unique only: {1,2,3}\nval ages = mapOf("Aman" to 21, "Riya" to 22) // key -> value O(1)`,
    whatItDoes: '`listOf` / `setOf` / `mapOf` read-only hote hain; modify karna ho to `mutableListOf` use karo.',
    whyUseIt: 'Immutable collections Jetpack Compose recomposition aur multithreading bugs rokte hain.',
    mistakeToAvoid: 'Direct `MutableList` UI ko expose mat karo — read-only `List` expose karo!',
  },
  {
    id: 'kt-zero-7', lang: 'android', stage: 'Core Foundation',
    title: '0.7 OOP: Class, Inheritance, Interface & Abstract',
    summary: 'Real-world entities (User, Payment, Vehicle) ko clean modular classes me design karna.',
    code: `interface PaymentMethod { fun pay(amount: Int) }\nopen class BaseUser(val name: String)\nclass Admin(name: String) : BaseUser(name), PaymentMethod {\n    override fun pay(amount: Int) = println("Paid $amount")\n}`,
    whatItDoes: 'Kotlin classes default `final` hoti hain — inherit karne ke liye `open` lagana padta hai.',
    whyUseIt: 'Interfaces (like `Repository`) testability aur Clean Architecture ka base hain.',
    mistakeToAvoid: 'Composition (`interface` + constructor injection) ko deep inheritance chains se zyada prefer karo.',
  },
  {
    id: 'kt-zero-8', lang: 'android', stage: 'Advanced Production',
    title: '0.8 Exceptions, Result<T> & App Security Basics',
    summary: 'Crashes ko gracefully handle karna aur API keys / Firebase rules protect karna.',
    code: `fun parseAge(raw: String): Result<Int> = runCatching {\n    raw.toInt().also { require(it > 0) { "Invalid age" } }\n}`,
    whatItDoes: '`Result<T>` success aur failure dono ko type-safely wrap karta hai bina app crash kiye.',
    whyUseIt: 'Production apps Kabhi unexpected input par crash nahi hoti — API keys `local.properties` / backend me rakho.',
    mistakeToAvoid: 'Empty `catch (e: Exception) {}` block kabhi mat likho — bug chhup jata hai!',
  },

  // ==================== PYTHON ZERO-TO-HERO ====================
  {
    id: 'py-zero-1', lang: 'python', stage: 'Zero (Absolute Beginner)',
    title: '0.1 Variables, Input, f-Strings & Data Types',
    summary: 'Python readable English jaisa hai — bina semicolon aur braces ke coding start karo!',
    code: `name = "Krishna"\nage = 21\nis_dev = True\nprint(f"Hi {name}, age {age}")`,
    whatItDoes: 'Dynamic typing automatically `str`, `int`, `float`, `bool` detect karta hai.',
    whyUseIt: 'Beginner ke liye sabse fast learning curve — AI, Automation & Backend sab me king!',
    mistakeToAvoid: 'Indentation (4 spaces) strictly consistent rakho warna `IndentationError` aayega.',
  },
  {
    id: 'py-zero-2', lang: 'python', stage: 'Zero (Absolute Beginner)',
    title: '0.2 Conditions, Loops & Functions',
    summary: 'Control flow: `if / elif / else`, `for x in range()`, `def` functions with default args.',
    code: `def check_grade(score=0):\n    if score >= 80:\n        return "A"\n    elif score >= 50:\n        return "Pass"\n    return "Retry"`,
    whatItDoes: '`for` aur `def` clean reusable logic blocks banate hain.',
    whyUseIt: 'Har script, API route aur ML pipeline inhi building blocks se banti hai.',
    mistakeToAvoid: 'Default argument me mutable `def f(arr=[]):` kabhi mat do — shared state bug hota hai!',
  },

  // ==================== JS / TS / NEXT / EXPRESS ZERO-TO-HERO ====================
  {
    id: 'js-zero-1', lang: 'javascript', stage: 'Zero (Absolute Beginner)',
    title: '0.1 Variables, Types, Template Strings & Equality',
    summary: 'Browser aur Node.js dono ki core language — `const`, `let`, `===` se bugs zero karo.',
    code: `const user = "Kode Sikker";\nlet score = 10;\nconsole.log(\`\${user} score: \${score}\`);\nconsole.log(score === 10); // true`,
    whatItDoes: 'Backticks `` `...` `` string interpolation aur `===` strict type+value equality deta hai.',
    whyUseIt: 'Web, React, Next.js, Express aur React Native sab JavaScript par chalte hain.',
    mistakeToAvoid: '`==` avoid karo (`"1" == 1` true hota hai!) — hamesha `===` use karo.',
  },
  {
    id: 'nx-zero-1', lang: 'nextjs', stage: 'Zero (Absolute Beginner)',
    title: '0.1 App Router Folder Structure Explained',
    summary: 'Next.js me folder name = website URL! `app/about/page.tsx` → `/about`.',
    code: `app/\n├── layout.tsx   // Shared navbar & footer\n├── page.tsx     // Home page (/)\n├── about/page.tsx\n└── api/hello/route.ts`,
    whatItDoes: 'File-based routing automatically SSR pages aur REST API endpoints generate karta hai.',
    whyUseIt: 'SEO, lightning speed aur full-stack TypeScript ek single repo me!',
    mistakeToAvoid: 'Browser hooks (`useState`) bina `"use client"` lagaye Server Component me mat use karo.',
  },
  {
    id: 'ex-zero-1', lang: 'express', stage: 'Zero (Absolute Beginner)',
    title: '0.1 Express Request-Response Lifecycle',
    summary: 'Client request bhejta hai → Middleware run hota hai → Route JSON response return karta hai.',
    code: `import express from "express";\nconst app = express();\napp.use(express.json());\napp.get("/", (req, res) => res.json({ status: "OK" }));\napp.listen(3000);`,
    whatItDoes: '`express.json()` incoming JSON body ko `req.body` object me parse karta hai.',
    whyUseIt: 'Simple, lightweight aur 5 minutes me production REST API ready!',
    mistakeToAvoid: '`app.use(express.json())` bhool gaye to POST me `req.body` hamesha `undefined` aayega!',
  },
  {
    id: 'dsa-zero-1', lang: 'dsa', stage: 'Zero (Absolute Beginner)',
    title: '0.1 Big-O Time & Space Complexity Cheat-Sheet',
    summary: 'Interviews me sabse pehle yahi puchte hain: tumhara code kitna fast aur memory-efficient hai?',
    code: `O(1)      -> HashMap lookup / Array index\nO(log n)  -> Binary Search\nO(n)      -> Single loop / Two Pointers\nO(n log n)-> MergeSort / QuickSort avg\nO(n²)     -> Nested loops (avoid for n > 10^4!)`,
    whatItDoes: 'Input size `n` badhne par runtime aur RAM kitni tez badhti hai, yeh measure karta hai.',
    whyUseIt: 'Big-O samajh kar hi TLE (Time Limit Exceeded) errors fix hote hain.',
    mistakeToAvoid: 'Constant factors ignore karo (`O(2n)` = `O(n)`), par hidden loops (`arr.includes` inside `for`) pakdo!',
  },
];
