import type { LanguageId, VideoLanguage } from '../types';

export interface CuratedVideo {
  id: string;
  tech: LanguageId;
  lang: VideoLanguage;
  title: string;
}

export const CURATED_VIDEOS: CuratedVideo[] = [
  // Android / Kotlin / Jetpack Compose
  { id: 'SW7dQLO7YIY', tech: 'android', lang: 'hindi', title: 'Jetpack Compose Full Course (Beginner to Advanced)' },
  { id: '6_wK_Ud8--0', tech: 'android', lang: 'english', title: 'Jetpack Compose Beginner Crash Course' },
  { id: 'mVAC3OcNDlg', tech: 'android', lang: 'tamil', title: 'Kotlin Course — Tamil Tutorial for Beginners' },
  { id: 'oMXEDvzBAHI', tech: 'android', lang: 'telugu', title: 'Full Kotlin Crash Course for Beginners' },

  // Python
  { id: 'UrsmFxEIp5k', tech: 'python', lang: 'hindi', title: 'Python Full Course in Hindi (Complete)' },
  { id: 'QXeEoD0pB3E', tech: 'python', lang: 'english', title: 'Python Full Course for Beginners (Zero to Hero)' },
  { id: 'm67-bOpOoPU', tech: 'python', lang: 'tamil', title: 'Python Full Course for Beginners in Tamil' },
  { id: 'fHKPQEVCX-s', tech: 'python', lang: 'telugu', title: 'Python Full Course in Telugu (Zero to Hero)' },

  // JavaScript
  { id: '-SiSs97Zybk', tech: 'javascript', lang: 'hindi', title: 'JavaScript Full Course in Hindi' },
  { id: 'EerdGm-ehJQ', tech: 'javascript', lang: 'english', title: 'JavaScript Full Course — Beginner to Pro' },
  { id: 'poo0BXryffI', tech: 'javascript', lang: 'tamil', title: 'JavaScript Complete Tutorial in Tamil' },
  { id: 'U4rOQdCL9Cg', tech: 'javascript', lang: 'telugu', title: 'JavaScript Full Course in Telugu' },

  // Next.js
  { id: 'k5NaNW8NMhs', tech: 'nextjs', lang: 'hindi', title: 'Next.js Crash Course in Hindi' },
  { id: 'ZVnjOPwW4ZA', tech: 'nextjs', lang: 'english', title: 'Next.js App Router Tutorial for Beginners' },

  // Express.js
  { id: 'XB247JIDmUI', tech: 'express', lang: 'hindi', title: 'Express.js Tutorial in Hindi' },
  { id: 'SccSCuHhOw0', tech: 'express', lang: 'english', title: 'Learn Express.js in 35 Minutes' },

  // React
  { id: '-mJFZp84TIY', tech: 'react', lang: 'hindi', title: 'React & Redux Complete Course in Hindi' },
  { id: 'TtPXvEcE11E', tech: 'react', lang: 'english', title: 'React Tutorial Full Course — Beginner to Pro' },

  // DSA
  { id: 'zFvXtPg8IZU', tech: 'dsa', lang: 'hindi', title: 'Complete DSA in Hindi (Chai aur DSA)' },
  { id: 'VTLCoHnyACE', tech: 'dsa', lang: 'english', title: 'Algorithms & Data Structures Full Course' },
  { id: '-PPCDEOOYF0', tech: 'dsa', lang: 'tamil', title: 'Learn DSA in 2 Hours — Tamil Tutorial' },
  { id: 'WJH_jPaNbVg', tech: 'dsa', lang: 'telugu', title: 'DSA Full Course in 4 Hours (Telugu)' },

  // Java & Spring Boot
  { id: 'ntLJmHOJ0ME', tech: 'java', lang: 'hindi', title: 'Java Full Course for Beginners (Hindi)' },
  { id: 'q6z_UCBM5Ek', tech: 'java', lang: 'english', title: 'Complete Java Development Full Course' },
  { id: '729Pd-ZQ4uA', tech: 'springboot', lang: 'hindi', title: 'Spring Boot Tutorial in Hindi' },

  // SQL, MongoDB, Docker
  { id: 'a4xjpxzqN1Q', tech: 'sql', lang: 'hindi', title: 'Master SQL in One Video (Hindi)' },
  { id: '7S_tz1z_5bA', tech: 'sql', lang: 'english', title: 'SQL Course for Beginners (Full Course)' },
  { id: 'M1dKYQ7GsTg', tech: 'mongodb', lang: 'hindi', title: 'MongoDB Full Course in Hindi' },
  { id: 'sKOs4uE-ClM', tech: 'docker', lang: 'hindi', title: 'Docker Full Course in Hindi' },

  // C, C++, Go, Rust, Swift, Flutter, TS, Node, HTML/CSS
  { id: '7Dh73z3icd8', tech: 'c', lang: 'hindi', title: 'C Language Tutorial for Beginners (Hindi)' },
  { id: 'Cyha_W_gPdg', tech: 'cpp', lang: 'hindi', title: 'C++ in One Shot (Hindi)' },
  { id: 'yZgwW6Yuc_E', tech: 'go', lang: 'english', title: 'Master Golang in One Video' },
  { id: 'BpPEoZW5IiY', tech: 'rust', lang: 'english', title: 'Rust Programming Complete Course' },
  { id: 'CzRQ9mnmh44', tech: 'dart', lang: 'english', title: 'Complete Dart & Flutter Developer Course' },
  { id: 'b1oC7sLIgpI', tech: 'swift', lang: 'english', title: 'SwiftUI Fundamentals Full Course' },
  { id: 'kvP6hDXWy88', tech: 'typescript', lang: 'hindi', title: 'TypeScript Course in One Shot (Hindi)' },
  { id: '_P4hnzTnK64', tech: 'nodejs', lang: 'hindi', title: 'Node.js Full Course in Hindi' },
  { id: 'luAkR9VaLcw', tech: 'htmlcss', lang: 'hindi', title: 'HTML & CSS Full Course (Beginner to Pro)' },
];

export function findDefaultVideo(tech: LanguageId, lang: VideoLanguage): CuratedVideo {
  return (
    CURATED_VIDEOS.find((v) => v.tech === tech && v.lang === lang) ??
    CURATED_VIDEOS.find((v) => v.tech === tech) ??
    CURATED_VIDEOS.find((v) => v.lang === lang) ??
    CURATED_VIDEOS[0]
  );
}
