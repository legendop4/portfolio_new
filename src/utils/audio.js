// Synthesized Cyber Web Audio FX
let audioCtx = null;
let soundEnabled = true;

const getAudioContext = () => {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

export const playCyberBeep = (freq = 800, type = 'sine', duration = 0.05, gainValue = 0.03) => {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) {
    // Ignore audio autoplay restrictions gracefully
  }
};

export const playClickFx = () => playCyberBeep(1200, 'triangle', 0.04, 0.04);
export const playHoverFx = () => playCyberBeep(600, 'sine', 0.02, 0.015);
export const playTerminalTypeFx = () => playCyberBeep(900 + Math.random() * 400, 'square', 0.015, 0.01);
export const playSuccessFx = () => {
  playCyberBeep(523.25, 'sine', 0.08, 0.04); // C5
  setTimeout(() => playCyberBeep(659.25, 'sine', 0.08, 0.04), 80); // E5
  setTimeout(() => playCyberBeep(783.99, 'sine', 0.12, 0.05), 160); // G5
};

export const toggleAudio = (state) => {
  soundEnabled = state;
  return soundEnabled;
};

export const isAudioEnabled = () => soundEnabled;
