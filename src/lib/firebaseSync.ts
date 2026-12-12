import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import type { UserBadge, UserProgress } from '../types';

const STORAGE_KEY = 'kodesikker_progress_v1';
const LEGACY_STORAGE_KEY = 'droidquest_progress_v1';
const FB_CONFIG_KEY = 'kodesikker_firebase_config_v1';

export interface FirebaseConfigInput {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
}

export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultProgress(): UserProgress {
  return {
    playerName: 'Kode Hero',
    selectedLanguage: 'android',
    lastQuestId: undefined,
    lastQuestStage: 'learn',
    draftCodes: {},
    xp: 0,
    hearts: 5,
    maxHearts: 5,
    streak: 1,
    lastActiveDate: getTodayISO(),
    completedQuests: [],
    completedProjectSteps: [],
    solvedBugs: [],
    bugHighScore: 0,
    examHistory: [],
    mistakeLog: [],
    soundEnabled: true,
    firebaseEnabled: false,
  };
}

export function loadLocalProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const base = createDefaultProgress();
    const today = getTodayISO();
    let streak = parsed.streak ?? 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(parsed.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) streak += 1;
      else if (diffDays > 1) streak = 1;
    }
    return {
      ...base,
      ...parsed,
      streak,
      lastActiveDate: today,
      hearts: Math.min(base.maxHearts, Math.max(1, parsed.hearts ?? base.maxHearts)),
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveLocalProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function loadSavedFirebaseConfig(): FirebaseConfigInput | null {
  try {
    const raw = localStorage.getItem(FB_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FirebaseConfigInput;
    if (!parsed.apiKey || !parsed.projectId || !parsed.appId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveFirebaseConfig(config: FirebaseConfigInput | null): void {
  if (!config) {
    localStorage.removeItem(FB_CONFIG_KEY);
    return;
  }
  localStorage.setItem(FB_CONFIG_KEY, JSON.stringify(config));
}

function getOrInitFirebaseApp(config: FirebaseConfigInput): FirebaseApp {
  const existing = getApps().find((a) => a.name === 'kodesikker-cloud');
  if (existing) return existing;
  return initializeApp(config, 'kodesikker-cloud');
}

export async function syncProgressToFirebase(
  config: FirebaseConfigInput,
  progress: UserProgress
): Promise<{ ok: boolean; message: string; uid?: string }> {
  try {
    const app = getOrInitFirebaseApp(config);
    const auth = getAuth(app);
    const cred = auth.currentUser ? { user: auth.currentUser } : await signInAnonymously(auth);
    const db = getFirestore(app);
    await setDoc(
      doc(db, 'kodesikker_users', cred.user.uid),
      {
        ...progress,
        firebaseEnabled: true,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return {
      ok: true,
      message: 'Cloud Sync successful! Aapka progress Firebase Firestore me safe hai.',
      uid: cred.user.uid,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Firebase sync failed';
    return { ok: false, message: `Sync error: ${msg}` };
  }
}

export async function pullProgressFromFirebase(
  config: FirebaseConfigInput
): Promise<{ ok: boolean; message: string; data?: UserProgress }> {
  try {
    const app = getOrInitFirebaseApp(config);
    const auth = getAuth(app);
    const cred = auth.currentUser ? { user: auth.currentUser } : await signInAnonymously(auth);
    const db = getFirestore(app);
    const snap = await getDoc(doc(db, 'kodesikker_users', cred.user.uid));
    if (!snap.exists()) {
      return { ok: false, message: 'Firebase par abhi koi saved progress nahi mila. Pehle Push/Sync karein.' };
    }
    const raw = snap.data() as Partial<UserProgress>;
    return {
      ok: true,
      message: 'Cloud data loaded successfully!',
      data: { ...createDefaultProgress(), ...raw, firebaseEnabled: true },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Firebase pull failed';
    return { ok: false, message: `Pull error: ${msg}` };
  }
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentXp: number;
  neededXp: number;
  percent: number;
} {
  const levels = [
    { level: 1, min: 0, title: 'Code Rookie' },
    { level: 2, min: 250, title: 'Syntax Scout' },
    { level: 3, min: 600, title: 'Logic Crafter' },
    { level: 4, min: 1100, title: 'API Ninja' },
    { level: 5, min: 1750, title: 'Arch Tactician' },
    { level: 6, min: 2550, title: 'Cloud Builder' },
    { level: 7, min: 3500, title: 'Polyglot Knight' },
    { level: 8, min: 4600, title: 'Staff Engineer' },
  ];

  let current = levels[0];
  let nextMin = levels[1].min;

  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].min) {
      current = levels[i];
      nextMin = levels[i + 1]?.min ?? levels[i].min + 1500;
    }
  }

  const currentXp = xp - current.min;
  const neededXp = nextMin - current.min;
  const percent = Math.min(100, Math.round((currentXp / neededXp) * 100));

  return { level: current.level, title: current.title, currentXp, neededXp, percent };
}

export function computeBadges(progress: UserProgress): UserBadge[] {
  const kotlinDone = progress.completedQuests.filter((id) => id.startsWith('kt-')).length;
  const composeDone = progress.completedQuests.filter((id) => id.startsWith('jc-')).length;
  const retrofitDone = progress.completedQuests.filter((id) => id.startsWith('rf-')).length;
  const archDone = progress.completedQuests.filter((id) => id.startsWith('ar-')).length;
  const passedExam = progress.examHistory.some((e) => e.passed);
  const sPlusExam = progress.examHistory.some((e) => e.grade === 'S+');

  return [
    {
      id: 'first-blood',
      name: 'First Quest',
      description: 'Apna pehla coding quest complete karein',
      icon: '⚔️',
      unlocked: progress.completedQuests.length >= 1,
    },
    {
      id: 'kotlin-slayer',
      name: 'Kotlin Slayer',
      description: '3+ Kotlin quests clear karein',
      icon: '🟣',
      unlocked: kotlinDone >= 3,
    },
    {
      id: 'compose-artist',
      name: 'Compose Artist',
      description: '3+ Jetpack Compose quests clear karein',
      icon: '🎨',
      unlocked: composeDone >= 3,
    },
    {
      id: 'api-hunter',
      name: 'API Hunter',
      description: '3+ Retrofit quests clear karein',
      icon: '🌐',
      unlocked: retrofitDone >= 3,
    },
    {
      id: 'arch-master',
      name: 'Arch Tactician',
      description: 'MVC, MVP & MVVM quests clear karein',
      icon: '🏛️',
      unlocked: archDone >= 3,
    },
    {
      id: 'certified',
      name: 'Exam Certified',
      description: 'Koi bhi professional test pass karein',
      icon: '🏆',
      unlocked: passedExam,
    },
    {
      id: 'grandmaster',
      name: 'S+ Grandmaster',
      description: 'Test me 90%+ (S+ Grade) score karein',
      icon: '👑',
      unlocked: sPlusExam,
    },
    {
      id: 'bug-terminator',
      name: 'Bug Terminator',
      description: 'Bug Hunter me 5+ bugs pakdein',
      icon: '🐞',
      unlocked: progress.solvedBugs.length >= 5,
    },
    {
      id: 'project-shipper',
      name: 'App Shipper',
      description: 'Native Project ke 4+ milestones complete karein',
      icon: '🚀',
      unlocked: progress.completedProjectSteps.length >= 4,
    },
  ];
}
