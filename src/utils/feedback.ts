// Zero-dependency Web Audio API synthesizer + Haptic vibration feedback

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export type SoundType =
  | 'tap'
  | 'select'
  | 'hold-start'
  | 'hold-complete'
  | 'lock'
  | 'tick'
  | 'alarm'
  | 'reveal'
  | 'victory';

export function playSound(type: SoundType, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const tone = (
    freq: number,
    duration: number,
    delay = 0,
    volume = 0.08,
    oscType: OscillatorType = 'sine',
    endFreq?: number
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(freq, now + delay);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + duration);
    }
    gain.gain.setValueAtTime(0.001, now + delay);
    gain.gain.linearRampToValueAtTime(volume, now + delay + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + duration + 0.02);
  };

  try {
    switch (type) {
      case 'tap':
        tone(420, 0.045, 0, 0.04, 'triangle', 320);
        break;
      case 'select':
        tone(520, 0.06, 0, 0.055, 'sine', 640);
        break;
      case 'hold-start':
        tone(280, 0.07, 0, 0.04, 'sine', 360);
        break;
      case 'hold-complete':
        tone(523.25, 0.09, 0, 0.09, 'triangle');
        tone(783.99, 0.14, 0.06, 0.1, 'triangle');
        break;
      case 'lock':
        tone(440, 0.07, 0, 0.07, 'sine');
        tone(659.25, 0.11, 0.05, 0.08, 'sine');
        break;
      case 'tick':
        tone(740, 0.045, 0, 0.05, 'triangle');
        break;
      case 'alarm':
        [0, 0.14, 0.28].forEach((d, i) => {
          tone(820 + i * 90, 0.11, d, 0.1, 'square');
        });
        break;
      case 'reveal':
        [392.0, 523.25, 659.25, 783.99].forEach((f, i) => {
          tone(f, 0.18, i * 0.065, 0.09, 'triangle');
        });
        break;
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          tone(f, 0.28, i * 0.09, 0.11, 'triangle');
        });
        break;
    }
  } catch {
    // Ignore audio context restrictions
  }
}

export type HapticPattern = 'light' | 'medium' | 'confirm' | 'reveal' | 'warning';

export function triggerHaptic(pattern: HapticPattern, enabled: boolean): void {
  if (!enabled) return;
  try {
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    switch (pattern) {
      case 'light':
        navigator.vibrate(10);
        break;
      case 'medium':
        navigator.vibrate(22);
        break;
      case 'confirm':
        navigator.vibrate([18, 35, 28]);
        break;
      case 'reveal':
        navigator.vibrate([25, 40, 35, 40, 50]);
        break;
      case 'warning':
        navigator.vibrate([40, 40, 40]);
        break;
    }
  } catch {
    // Ignore unsupported devices (e.g. iOS Safari)
  }
}
