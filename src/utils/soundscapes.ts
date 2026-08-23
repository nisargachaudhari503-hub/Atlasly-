/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Lightweight Web Audio API synthesizer for ambient travel soundscapes
let audioCtx: AudioContext | null = null;
let currentNodes: { stop: () => void } | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export type SoundscapeType = 'ocean' | 'zen' | 'cafe' | 'alpine' | 'desert';

export function playSoundscape(type: SoundscapeType): () => void {
  stopSoundscape();
  const ctx = getAudioContext();
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.12, ctx.currentTime);
  masterGain.connect(ctx.destination);

  let isPlaying = true;
  const activeSources: { stop?: () => void; disconnect?: () => void }[] = [];

  if (type === 'ocean') {
    // Pink noise buffer with lowpass modulation for gentle ocean waves
    const bufferSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      data[i] = (b0 + b1 + b2) * 0.15;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, ctx.currentTime);

    // LFO for ocean wave surge (every ~6 seconds)
    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.16, ctx.currentTime);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(250, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    noise.connect(filter);
    filter.connect(masterGain);

    noise.start();
    lfo.start();
    activeSources.push(noise, lfo);
  } else if (type === 'zen') {
    // Warm Tibetan bowl / bell resonant sine tones
    const frequencies = [261.63, 392.00, 523.25, 659.25];
    const oscs: OscillatorNode[] = [];

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq + idx * 0.5, ctx.currentTime);

      gain.gain.setValueAtTime(0.04 / (idx + 1), ctx.currentTime);
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, ctx.currentTime);
      filter.Q.setValueAtTime(8, ctx.currentTime);

      osc.connect(gain);
      gain.connect(filter);
      filter.connect(masterGain);
      osc.start();
      oscs.push(osc);
      activeSources.push(osc);
    });
  } else if (type === 'alpine') {
    // Low whispering wind harmonic drone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(110, ctx.currentTime);
    osc2.frequency.setValueAtTime(164.81, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, ctx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);
    osc1.start();
    osc2.start();
    activeSources.push(osc1, osc2);
  } else {
    // Warm ambient pad
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, ctx.currentTime);
    osc.connect(filter);
    filter.connect(masterGain);
    osc.start();
    activeSources.push(osc);
  }

  const stopFunc = () => {
    if (!isPlaying) return;
    isPlaying = false;
    try {
      masterGain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      setTimeout(() => {
        activeSources.forEach((s) => {
          try {
            if (s.stop) s.stop();
            if (s.disconnect) s.disconnect();
          } catch {
            // Safe cleanup
          }
        });
      }, 500);
    } catch {
      // Audio cleanup error handling
    }
  };

  currentNodes = { stop: stopFunc };
  return stopFunc;
}

export function stopSoundscape() {
  if (currentNodes) {
    currentNodes.stop();
    currentNodes = null;
  }
}
