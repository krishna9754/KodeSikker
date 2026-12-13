// Real Web Speech API Voice Narrator so the speaker button reads notes/explanations aloud!

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakText(text: string, lang: 'hi-IN' | 'en-IN' | 'en-US' = 'en-IN'): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
    const clean = text.replace(/`+/g, '').replace(/\*\*+/g, '').trim();
    if (!clean) return;
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = lang;
    utter.rate = 0.98;
    utter.pitch = 1.0;

    // Try selecting a matching natural voice if installed
    const voices = window.speechSynthesis.getVoices();
    const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (exact) utter.voice = exact;
    else if (prefix) utter.voice = prefix;

    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech errors on restricted browsers
  }
}
