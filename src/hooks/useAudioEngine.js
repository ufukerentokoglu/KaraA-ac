import { useEffect, useRef } from 'react';

/**
 * Web Audio motoru: rüzgar (filtrelenmiş beyaz gürültü), lokomotif tıkırtısı,
 * sergi objeleri için spot osilatörü ve rozet bildirim sesi.
 * Tek bir AudioContext üzerinden sentezlenir; ilk kullanıcı etkileşiminde başlatılır.
 */
export function useAudioEngine(isAudioOn) {
  const audioCtxRef = useRef(null);
  const windNodeRef = useRef(null);
  const trainOscRef = useRef(null);
  const trainGainRef = useRef(null);
  const objectOscRef = useRef(null);
  const objectGainRef = useRef(null);

  const initAudioEngine = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      // 1. Wind Synthesis (Filtered White Noise)
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, ctx.currentTime);
      filter.Q.setValueAtTime(3, ctx.currentTime);

      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(0.02, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(windGain);
      windGain.connect(ctx.destination);
      whiteNoise.start();
      windNodeRef.current = windGain;

      // 2. Train Locomotive Clacking Synthesis
      const osc = ctx.createOscillator();
      const trainGain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(55, ctx.currentTime);

      const trainFilter = ctx.createBiquadFilter();
      trainFilter.type = 'lowpass';
      trainFilter.frequency.setValueAtTime(120, ctx.currentTime);

      trainGain.gain.setValueAtTime(0.0, ctx.currentTime);

      osc.connect(trainFilter);
      trainFilter.connect(trainGain);
      trainGain.connect(ctx.destination);
      osc.start();

      trainOscRef.current = osc;
      trainGainRef.current = trainGain;

      // 3. Exhibition Spot Osc for object sounds
      const objOsc = ctx.createOscillator();
      const objGain = ctx.createGain();
      objOsc.type = 'sine';
      objOsc.frequency.setValueAtTime(220, ctx.currentTime);
      objGain.gain.setValueAtTime(0.0, ctx.currentTime);

      objOsc.connect(objGain);
      objGain.connect(ctx.destination);
      objOsc.start();

      objectOscRef.current = objOsc;
      objectGainRef.current = objGain;

      // Fluctuating wind frequencies
      setInterval(() => {
        if (ctx.state === 'running') {
          const oscFreq = 300 + Math.random() * 250;
          filter.frequency.exponentialRampToValueAtTime(oscFreq, ctx.currentTime + 1.5);
        }
      }, 2000);
    } catch (e) {
      console.warn('Web Audio API was not initiated:', e);
    }
  };

  useEffect(() => {
    if (!audioCtxRef.current) return;
    if (isAudioOn) {
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (windNodeRef.current) windNodeRef.current.gain.setTargetAtTime(0.015, audioCtxRef.current.currentTime, 1);
    } else {
      if (windNodeRef.current) windNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 1);
      if (trainGainRef.current) trainGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 1);
    }
  }, [isAudioOn]);

  const triggerTrainSfx = (active) => {
    if (!audioCtxRef.current || !isAudioOn || !trainGainRef.current) return;
    const targetVolume = active ? 0.03 : 0.0;
    trainGainRef.current.gain.setTargetAtTime(targetVolume, audioCtxRef.current.currentTime, 1.5);
  };

  const triggerObjectSfx = (type) => {
    if (!audioCtxRef.current || !isAudioOn || !objectOscRef.current || !objectGainRef.current) return;

    const ctx = audioCtxRef.current;
    if (type === 'clock_tick') {
      objectOscRef.current.frequency.setValueAtTime(880, ctx.currentTime);
      objectGainRef.current.gain.setValueAtTime(0.06, ctx.currentTime);
      objectGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    } else if (type === 'fire_crackle') {
      objectOscRef.current.frequency.setValueAtTime(150 + Math.random() * 600, ctx.currentTime);
      objectGainRef.current.gain.setValueAtTime(0.04, ctx.currentTime);
      objectGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    } else if (type === 'metal_clang') {
      objectOscRef.current.frequency.setValueAtTime(330, ctx.currentTime);
      objectGainRef.current.gain.setValueAtTime(0.08, ctx.currentTime);
      objectGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    } else if (type === 'train_horn') {
      objectOscRef.current.frequency.setValueAtTime(196, ctx.currentTime);
      objectGainRef.current.gain.setValueAtTime(0.04, ctx.currentTime);
      objectGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    } else if (type === 'paper_scratch') {
      objectOscRef.current.frequency.setValueAtTime(1200, ctx.currentTime);
      objectGainRef.current.gain.setValueAtTime(0.03, ctx.currentTime);
      objectGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    }
  };

  const playTrainRideSfx = () => {
    if (!audioCtxRef.current || !isAudioOn) return;
    const osc = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(100, audioCtxRef.current.currentTime);
    osc.frequency.linearRampToValueAtTime(300, audioCtxRef.current.currentTime + 1.2);
    gain.gain.setValueAtTime(0.04, audioCtxRef.current.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(audioCtxRef.current.destination);
    osc.start();
    osc.stop(audioCtxRef.current.currentTime + 1.2);
  };

  const playBadgeSound = () => {
    if (!audioCtxRef.current || !isAudioOn) return;
    const osc = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, audioCtxRef.current.currentTime);
    osc.frequency.setValueAtTime(659.25, audioCtxRef.current.currentTime + 0.15);
    osc.frequency.setValueAtTime(783.99, audioCtxRef.current.currentTime + 0.3);
    gain.gain.setValueAtTime(0.05, audioCtxRef.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(audioCtxRef.current.destination);
    osc.start();
    osc.stop(audioCtxRef.current.currentTime + 0.6);
  };

  return { initAudioEngine, triggerTrainSfx, triggerObjectSfx, playTrainRideSfx, playBadgeSound };
}
