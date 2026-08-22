// Web Audio API chime / serene reminder generator

export function playPrayerChime(type: 'adhan_chime' | 'notification' = 'adhan_chime') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    if (type === 'adhan_chime') {
      // Harmonic pentatonic chime series
      const frequencies = [261.63, 329.63, 392.00, 523.25, 659.25]; // C, E, G, C, E
      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.28);

        gain.gain.setValueAtTime(0, now + idx * 0.28);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.28 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.28 + 1.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.28);
        osc.stop(now + idx * 0.28 + 2.0);
      });
    } else {
      // Soft ping
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.45);
    }
  } catch (e) {
    console.warn('Audio alert unavailable', e);
  }
}
