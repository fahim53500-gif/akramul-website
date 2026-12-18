// Web Audio API synthesizer for authentic TV remote feedback, power chime, and Channel 1 studio audio

let audioCtx: AudioContext | null = null;
let studioInterval: number | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playRemoteClick(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(680, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.045);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // Ignore audio context block before user gesture
  }
}

export function playPowerOnChime(volumePercent: number, muted: boolean) {
  if (muted || volumePercent <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const notes = [392.0, 493.88, 587.33, 783.99]; // G4, B4, D5, G5 warm broadcast chord
    const vol = Math.max(0.02, (volumePercent / 100) * 0.09);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const startTime = ctx.currentTime + idx * 0.07;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 0.75);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.8);
    });
  } catch {
    // Ignore audio errors
  }
}

export function startStudioAmbient(volumePercent: number, muted: boolean) {
  stopStudioAmbient();
  if (muted || volumePercent <= 0) return;

  const playPad = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    const scale = [261.63, 329.63, 392.0, 493.88, 587.33]; // Cmaj9 soft notes
    const note = scale[Math.floor(Math.random() * scale.length)];
    const vol = Math.max(0.008, (volumePercent / 100) * 0.035);

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, ctx.currentTime);

      gain.gain.setValueAtTime(0.0005, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 2.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 2.5);
    } catch {
      // Ignore
    }
  };

  playPad();
  studioInterval = window.setInterval(playPad, 2200);
}

export function stopStudioAmbient() {
  if (studioInterval !== null) {
    window.clearInterval(studioInterval);
    studioInterval = null;
  }
}

export function speakSamiyaTribute(text: string, volumePercent: number, muted: boolean, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();
  if (muted || volumePercent <= 0) {
    if (onEnd) onEnd();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const bnVoice = voices.find((v) => v.lang.toLowerCase().startsWith('bn'));
  if (bnVoice) {
    utterance.voice = bnVoice;
    utterance.lang = bnVoice.lang;
  } else {
    utterance.lang = 'bn-BD';
  }
  utterance.rate = 0.94;
  utterance.pitch = 1.04;
  utterance.volume = Math.min(1, Math.max(0.1, volumePercent / 100));
  utterance.onend = () => {
    if (onEnd) onEnd();
  };
  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

export function stopSpeechTribute() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
