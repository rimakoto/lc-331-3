import { useEffect, useRef, useCallback } from 'react';
import { WeatherType } from '../types/weather';

export const useWeatherSound = (
  weatherType: WeatherType,
  intensity: number,
  enabled: boolean
) => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const rainNodesRef = useRef<{
    noise: AudioBufferSourceNode;
    gain: GainNode;
    filter: BiquadFilterNode;
  } | null>(null);
  const thunderTimeoutRef = useRef<number | null>(null);
  const birdTimeoutRef = useRef<number | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    return audioContextRef.current;
  }, []);

  const createPinkNoise = useCallback((ctx: AudioContext, duration: number = 2): AudioBuffer => {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    return buffer;
  }, []);

  const startRainSound = useCallback((ctx: AudioContext, volume: number) => {
    if (rainNodesRef.current) {
      rainNodesRef.current.gain.gain.setTargetAtTime(volume * 0.4, ctx.currentTime, 0.5);
      return;
    }

    const noiseBuffer = createPinkNoise(ctx, 5);
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000 + intensity * 8;
    filter.Q.value = 0.5;

    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(volume * 0.4, ctx.currentTime, 0.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    rainNodesRef.current = { noise, gain, filter };
  }, [createPinkNoise, intensity]);

  const stopRainSound = useCallback((ctx: AudioContext) => {
    if (rainNodesRef.current) {
      rainNodesRef.current.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => {
        if (rainNodesRef.current) {
          rainNodesRef.current.noise.stop();
          rainNodesRef.current.noise.disconnect();
          rainNodesRef.current.gain.disconnect();
          rainNodesRef.current.filter.disconnect();
          rainNodesRef.current = null;
        }
      }, 500);
    }
  }, []);

  const playThunder = useCallback((ctx: AudioContext, volume: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80 + Math.random() * 40, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.5);

    filter.type = 'lowpass';
    filter.frequency.value = 500;

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume * 0.8, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5 + Math.random() * 2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 4);
  }, []);

  const playBirdChirp = useCallback((ctx: AudioContext, volume: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const baseFreq = 1200 + Math.random() * 600;
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.setValueAtTime(baseFreq * 1.1, ctx.currentTime + 0.05);
    osc.frequency.setValueAtTime(baseFreq * 0.9, ctx.currentTime + 0.1);
    osc.frequency.setValueAtTime(baseFreq * 1.15, ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume * 0.15, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  }, []);

  const scheduleThunder = useCallback((ctx: AudioContext, volume: number) => {
    const scheduleNext = () => {
      const interval = (3 + Math.random() * 7) * (1000 / (intensity / 50));
      thunderTimeoutRef.current = window.setTimeout(() => {
        playThunder(ctx, volume);
        scheduleNext();
      }, interval);
    };
    scheduleNext();
  }, [intensity, playThunder]);

  const scheduleBirds = useCallback((ctx: AudioContext, volume: number) => {
    const scheduleNext = () => {
      const interval = (2 + Math.random() * 5) * 1000;
      birdTimeoutRef.current = window.setTimeout(() => {
        playBirdChirp(ctx, volume);
        if (Math.random() > 0.5) {
          setTimeout(() => playBirdChirp(ctx, volume * 0.7), 150 + Math.random() * 200);
        }
        scheduleNext();
      }, interval);
    };
    scheduleNext();
  }, [playBirdChirp]);

  useEffect(() => {
    if (!enabled) {
      if (audioContextRef.current) {
        stopRainSound(audioContextRef.current);
      }
      if (thunderTimeoutRef.current) {
        clearTimeout(thunderTimeoutRef.current);
        thunderTimeoutRef.current = null;
      }
      if (birdTimeoutRef.current) {
        clearTimeout(birdTimeoutRef.current);
        birdTimeoutRef.current = null;
      }
      return;
    }

    const ctx = getAudioContext();
    const volume = Math.min(intensity / 100, 1);

    if (weatherType === 'rainy' || weatherType === 'thunderstorm') {
      startRainSound(ctx, volume);
    } else {
      stopRainSound(ctx);
    }

    if (weatherType === 'thunderstorm') {
      if (!thunderTimeoutRef.current) {
        scheduleThunder(ctx, volume);
      }
    } else {
      if (thunderTimeoutRef.current) {
        clearTimeout(thunderTimeoutRef.current);
        thunderTimeoutRef.current = null;
      }
    }

    if (weatherType === 'sunny' || weatherType === 'partly-cloudy') {
      if (!birdTimeoutRef.current) {
        scheduleBirds(ctx, volume);
      }
    } else {
      if (birdTimeoutRef.current) {
        clearTimeout(birdTimeoutRef.current);
        birdTimeoutRef.current = null;
      }
    }

    if (rainNodesRef.current) {
      rainNodesRef.current.filter.frequency.setTargetAtTime(
        1000 + intensity * 8,
        ctx.currentTime,
        0.3
      );
      rainNodesRef.current.gain.gain.setTargetAtTime(volume * 0.4, ctx.currentTime, 0.3);
    }

    return () => {
      if (thunderTimeoutRef.current) {
        clearTimeout(thunderTimeoutRef.current);
        thunderTimeoutRef.current = null;
      }
      if (birdTimeoutRef.current) {
        clearTimeout(birdTimeoutRef.current);
        birdTimeoutRef.current = null;
      }
    };
  }, [weatherType, intensity, enabled, getAudioContext, startRainSound, stopRainSound, scheduleThunder, scheduleBirds]);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        stopRainSound(audioContextRef.current);
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      if (thunderTimeoutRef.current) {
        clearTimeout(thunderTimeoutRef.current);
      }
      if (birdTimeoutRef.current) {
        clearTimeout(birdTimeoutRef.current);
      }
    };
  }, [stopRainSound]);

  return { enabled };
};
