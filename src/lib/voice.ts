// Sarvam AI Text-to-Speech client (via secure /api/tts Vercel proxy)
// Automatically falls back to browser speechSynthesis if SARVAM_API_KEY is not set yet.

import type { UiLanguage } from '../types';

let currentAudio: HTMLAudioElement | null = null;
let lastProvider: 'sarvam' | 'browser' = 'browser';

export function mapUiLangToSarvamCode(uiLang?: UiLanguage): string {
  switch (uiLang) {
    case 'hi':
    case 'hinglish':
      return 'hi-IN';
    case 'ta':
      return 'ta-IN';
    case 'te':
      return 'te-IN';
    case 'kn':
      return 'kn-IN';
    case 'bn':
      return 'bn-IN';
    case 'en':
    default:
      return 'en-IN';
  }
}

export function getLastVoiceProvider(): 'sarvam' | 'browser' {
  return lastProvider;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakWithBrowser(text: string, langCode: string): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode;
    utter.rate = 0.98;
    const voices = window.speechSynthesis.getVoices();
    const exact = voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase());
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(langCode.slice(0, 2).toLowerCase()));
    if (exact) utter.voice = exact;
    else if (prefix) utter.voice = prefix;
    lastProvider = 'browser';
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore
  }
}

export async function speakText(
  text: string,
  langCode: string = 'hi-IN',
  speaker: string = 'shubh'
): Promise<'sarvam' | 'browser'> {
  stopSpeaking();
  const clean = text.replace(/`+/g, '').replace(/\*\*+/g, '').trim().slice(0, 2400);
  if (!clean) return 'browser';

  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: clean,
        language_code: langCode,
        target_language_code: langCode,
        speaker,
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as { audio?: string; mime?: string; format?: string };
      if (data.audio) {
        const mime = data.mime || `audio/${data.format || 'mpeg'}`;
        const audio = new Audio(`data:${mime};base64,${data.audio}`);
        currentAudio = audio;
        lastProvider = 'sarvam';
        await audio.play();
        return 'sarvam';
      }
    }
  } catch {
    // Fallback cleanly to browser voice
  }

  speakWithBrowser(clean, langCode);
  return 'browser';
}
