import { QUESTS, TRACKS } from './curriculum';
import { EXTRA_QUESTS, EXTRA_TRACKS, LANGUAGES } from './languages';
import { NEW_LANGUAGES, NEW_QUESTS, NEW_TRACKS } from './extraWorlds';
import { ANDROID_EXPANSION_QUESTS } from './androidExpansion';
import { UI_AND_ANDROID_QUESTS, UI_AND_ANDROID_STACKS, UI_AND_ANDROID_TRACKS } from './uiAndAndroidStacks';
import type { LanguageOption, Quest, Track, VideoLanguage } from '../types';

export const ALL_LANGUAGES: LanguageOption[] = [...LANGUAGES, ...UI_AND_ANDROID_STACKS, ...NEW_LANGUAGES];
export const ALL_TRACKS: Track[] = [...TRACKS, ...UI_AND_ANDROID_TRACKS, ...EXTRA_TRACKS, ...NEW_TRACKS];
export const ALL_QUESTS: Quest[] = [...QUESTS, ...ANDROID_EXPANSION_QUESTS, ...UI_AND_ANDROID_QUESTS, ...EXTRA_QUESTS, ...NEW_QUESTS];

export const VIDEO_LANGUAGES: {
  id: VideoLanguage;
  label: string;
  native: string;
  searchWord: string;
  channels: string[];
}[] = [
  { id: 'hindi', label: 'Hindi / Hinglish', native: 'हिन्दी', searchWord: 'Hindi', channels: ['CodeWithHarry', 'Apna College', 'Thapa Technical', 'CheezyCode', 'Striver'] },
  { id: 'english', label: 'English', native: 'EN', searchWord: 'English', channels: ['freeCodeCamp', 'Programming with Mosh', 'Traversy Media', 'Fireship'] },
  { id: 'tamil', label: 'Tamil', native: 'தமிழ்', searchWord: 'Tamil', channels: ['JVL Code', 'Error Makes Clever', 'Balachandra', 'EMC'] },
  { id: 'telugu', label: 'Telugu', native: 'తెలుగు', searchWord: 'Telugu', channels: ['Telugu Skillhub', 'College Coders', 'WebGuru', 'Vamsi Bhavani'] },
  { id: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ', searchWord: 'Kannada', channels: ['Codeio', 'Kannada Tech'] },
  { id: 'bengali', label: 'Bengali', native: 'বাংলা', searchWord: 'Bengali', channels: ['Learn with Sumit', 'Anisul Islam'] },
  { id: 'malayalam', label: 'Malayalam', native: 'മലയാളം', searchWord: 'Malayalam', channels: ['Brototype', 'Crossroads'] },
];

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export function buildYouTubeSearchUrl(topic: string, videoLang: VideoLanguage): string {
  const langObj = VIDEO_LANGUAGES.find((v) => v.id === videoLang) ?? VIDEO_LANGUAGES[0];
  const query = `${topic} tutorial in ${langObj.searchWord}`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export function buildYouTubeEmbedSearchUrl(topic: string, videoLang: VideoLanguage): string {
  const langObj = VIDEO_LANGUAGES.find((v) => v.id === videoLang) ?? VIDEO_LANGUAGES[0];
  const query = `${topic} tutorial ${langObj.searchWord}`;
  return `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(query)}&rel=0`;
}
