export type BeepOptions = {
  durationMs?: number;
  frequencyHz?: number;
  type?: OscillatorType;
  gain?: number;
};

let audioContext: AudioContext | null = null;

export async function beep(options: BeepOptions = {}): Promise<void> {
  const durationMs = options.durationMs ?? 90;
  const frequencyHz = options.frequencyHz ?? 660;
  const type: OscillatorType = options.type ?? 'sine';
  const gainValue = options.gain ?? 0.02;

  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    const ctx = audioContext;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequencyHz;
    gainNode.gain.value = gainValue;

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    const now = ctx.currentTime;
    oscillator.start(now);
    oscillator.stop(now + durationMs / 1000);
  } catch {
    // no-op if WebAudio unavailable
  }
}
