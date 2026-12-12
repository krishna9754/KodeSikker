// Lightweight Web Audio synth SFX so the app feels like a real arcade game with zero audio asset downloads

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration);
}

export const sfx = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 0.06, 'triangle', 0.05);
  },
  correct(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.09, 0);
    playTone(659.25, 0.12, 'triangle', 0.09, 0.07);
    playTone(783.99, 0.2, 'triangle', 0.1, 0.14);
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playTone(220, 0.14, 'sawtooth', 0.06, 0);
    playTone(174.61, 0.22, 'sawtooth', 0.06, 0.1);
  },
  levelUp(enabled: boolean) {
    if (!enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => {
      playTone(note, 0.22, 'triangle', 0.1, i * 0.08);
    });
  },
  badge(enabled: boolean) {
    if (!enabled) return;
    playTone(659.25, 0.1, 'sine', 0.09, 0);
    playTone(880, 0.14, 'sine', 0.09, 0.08);
    playTone(1174.66, 0.28, 'sine', 0.1, 0.16);
  },
};
