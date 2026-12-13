export type LanguageId =
  | 'android'
  | 'compose-ui'
  | 'xml'
  | 'tailwind'
  | 'retrofit-lib'
  | 'firebase-lib'
  | 'mvvm-lib'
  | 'nextjs'
  | 'react'
  | 'express'
  | 'nodejs'
  | 'dsa'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'java'
  | 'springboot'
  | 'htmlcss'
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'go'
  | 'rust'
  | 'swift'
  | 'dart'
  | 'sql'
  | 'mongodb'
  | 'docker'
  | 'sysdesign';

export type TrackId =
  | 'kotlin'
  | 'compose'
  | 'retrofit'
  | 'architecture'
  | 'xml-core'
  | 'tailwind-core'
  | 'firebase-core'
  | 'nextjs-core'
  | 'react-core'
  | 'express-core'
  | 'nodejs-core'
  | 'dsa-core'
  | 'python-core'
  | 'js-core'
  | 'ts-core'
  | 'java-core'
  | 'springboot-core'
  | 'htmlcss-core'
  | 'c-core'
  | 'cpp-core'
  | 'csharp-core'
  | 'go-core'
  | 'rust-core'
  | 'swift-core'
  | 'dart-core'
  | 'sql-core'
  | 'mongodb-core'
  | 'docker-core'
  | 'sysdesign-core';

export type UiLanguage = 'hinglish' | 'en' | 'hi' | 'ta' | 'te' | 'kn' | 'bn';

export type VideoLanguage = 'english' | 'hindi' | 'tamil' | 'telugu' | 'kannada' | 'bengali' | 'malayalam';

export type LanguageCategory = 'Mobile' | 'Frontend' | 'Backend' | 'CS & Core' | 'Data & Cloud';

export interface LanguageOption {
  id: LanguageId;
  name: string;
  shortName: string;
  category: LanguageCategory;
  tagline: string;
  icon: string;
  hex: string;
  badge: string;
  fileExt: string;
  trackIds: TrackId[];
}

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Boss';

export type NavTab = 'map' | 'study' | 'arena' | 'stacklab' | 'videos' | 'exams' | 'projects' | 'bughunt' | 'firebase';

export interface Track {
  id: TrackId;
  name: string;
  tagline: string;
  color: string; // tailwind accent key
  hex: string;
  icon: string;
  bossName: string;
  totalQuests: number;
}

export interface ConceptCard {
  heading: string;
  explanation: string;
  code: string;
  proTip?: string;
}

export interface CodeCheckRule {
  pattern: string; // regex source
  flags?: string;
  mustExist: boolean;
  errorTitle: string;
  errorHint: string; // Friendly Hinglish explanation when user makes this mistake
}

export interface CodeChallenge {
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  rules: CodeCheckRule[];
  successMessage: string;
}

export interface MiniQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quest {
  id: string;
  trackId: TrackId;
  order: number;
  level: Difficulty;
  title: string;
  subtitle: string;
  xp: number;
  durationMin: number;
  story: string;
  concepts: ConceptCard[];
  challenge: CodeChallenge;
  quickCheck: MiniQuestion[];
}

export interface ExamQuestion {
  id: string;
  trackId: TrackId | 'firebase';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  topic: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamDefinition {
  id: string;
  title: string;
  subtitle: string;
  durationSec: number;
  xpReward: number;
  passPercent: number;
  badgeName: string;
  filterTrack: TrackId | 'all';
  questionCount: number;
  color: string;
}

export interface ExamResult {
  id: string;
  examId: string;
  examTitle: string;
  score: number;
  total: number;
  percent: number;
  grade: 'S+' | 'A' | 'B' | 'C' | 'D';
  passed: boolean;
  timestamp: string;
  weakTopics: string[];
  xpEarned: number;
}

export interface ProjectStep {
  id: string;
  title: string;
  description: string;
  code: string;
  fileName: string;
  commonMistake: string;
  xp: number;
}

export interface ProjectMission {
  id: string;
  tier: 'Beginner' | 'Company Level';
  isGame?: boolean;
  title: string;
  subtitle: string;
  duration: string;
  xpTotal: number;
  stack: string[];
  architectureFlow: string[];
  folderStructure: string;
  interviewPitch: string;
  highlights?: string[];
  upgrades?: string[];
  steps: ProjectStep[];
}

export interface BugChallenge {
  id: string;
  trackId: TrackId;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  lines: string[];
  bugLineIndex: number;
  bugReason: string;
  fixLine: string;
  xp: number;
}

export interface UserBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export type ArenaStage = 'learn' | 'code' | 'quiz';

export interface UserProgress {
  playerName: string;
  selectedLanguage: LanguageId;
  uiLanguage?: UiLanguage;
  videoLanguage?: VideoLanguage;
  lastQuestId?: string;
  lastQuestStage?: ArenaStage;
  draftCodes?: Record<string, string>;
  xp: number;
  hearts: number;
  maxHearts: number;
  streak: number;
  lastActiveDate: string;
  completedQuests: string[];
  completedProjectSteps: string[];
  solvedBugs: string[];
  bugHighScore: number;
  examHistory: ExamResult[];
  mistakeLog: {
    id: string;
    questTitle: string;
    errorTitle: string;
    errorHint: string;
    timestamp: string;
  }[];
  soundEnabled: boolean;
  firebaseEnabled: boolean;
}
