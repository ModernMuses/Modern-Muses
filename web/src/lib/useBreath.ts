import React from 'react';
import type { BreathPreset } from './presets';
import { beep } from './audio';

const canVibrate = typeof navigator !== 'undefined' && 'vibrate' in navigator;

function vibrate(ms: number) {
  if (canVibrate) {
    navigator.vibrate(ms);
  }
}

type Phase = 'inhale' | 'hold' | 'exhale' | 'pause';

export function useBreath(preset: BreathPreset) {
  const [phase, setPhase] = React.useState<Phase>('inhale');
  const [secondsRemaining, setSecondsRemaining] = React.useState<number>(preset.cycle.inhale);
  const [progress, setProgress] = React.useState<number>(0);
  const [isRunning, setIsRunning] = React.useState<boolean>(false);
  const [endAtTs, setEndAtTs] = React.useState<number | null>(null);

  const totalCycle = preset.cycle.inhale + preset.cycle.hold + preset.cycle.exhale + preset.cycle.pause;

  const tickRef = React.useRef<number | null>(null);
  const startedRef = React.useRef<number | null>(null);

  const nextPhase = React.useCallback((prev: Phase): Phase => {
    if (prev === 'inhale') return preset.cycle.hold > 0 ? 'hold' : 'exhale';
    if (prev === 'hold') return 'exhale';
    if (prev === 'exhale') return preset.cycle.pause > 0 ? 'pause' : 'inhale';
    return 'inhale';
  }, [preset]);

  const phaseDuration = React.useCallback((p: Phase): number => {
    switch (p) {
      case 'inhale': return preset.cycle.inhale;
      case 'hold': return preset.cycle.hold;
      case 'exhale': return preset.cycle.exhale;
      case 'pause': return preset.cycle.pause;
    }
  }, [preset]);

  const scheduleTick = React.useCallback(() => {
    const update = () => {
      setSecondsRemaining(prev => {
        const next = prev - 1 / 10; // 100ms granularity
        return next >= 0 ? next : 0;
      });
      setProgress(prev => {
        return prev + (1 / (phaseDuration(phase) * 10 || 1));
      });
    };
    tickRef.current = window.setInterval(update, 100);
  }, [phase, phaseDuration]);

  const clearTick = React.useCallback(() => {
    if (tickRef.current) {
      window.clearInterval(tickRef.current);
      tickRef.current = null;
    }
  }, []);

  const rotatePhaseIfNeeded = React.useCallback(() => {
    setSecondsRemaining(prev => {
      if (prev > 0) return prev;
      // phase boundary
      const nxt = nextPhase(phase);
      setPhase(nxt);
      setProgress(0);
      const dur = phaseDuration(nxt);
      if (dur > 0) {
        if (nxt === 'inhale') {
          vibrate(10);
          if (preset.audio) beep({ frequencyHz: 720, durationMs: 80, type: 'sine' });
        }
        if (nxt === 'exhale') {
          vibrate(10);
          if (preset.audio) beep({ frequencyHz: 520, durationMs: 80, type: 'sine' });
        }
      }
      return dur;
    });
  }, [phase, nextPhase, phaseDuration, preset.audio]);

  const start = React.useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);
    setPhase('inhale');
    setSecondsRemaining(phaseDuration('inhale'));
    setProgress(0);
    startedRef.current = Date.now();
    setEndAtTs(Date.now() + preset.totalMinutes * 60 * 1000);
    scheduleTick();
  }, [isRunning, phaseDuration, preset, scheduleTick]);

  const stop = React.useCallback(() => {
    setIsRunning(false);
    clearTick();
  }, [clearTick]);

  React.useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(rotatePhaseIfNeeded, 120);
    return () => window.clearInterval(id);
  }, [isRunning, rotatePhaseIfNeeded]);

  React.useEffect(() => {
    if (!isRunning || endAtTs === null) return;
    const id = window.setInterval(() => {
      if (Date.now() >= endAtTs) {
        stop();
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [endAtTs, isRunning, stop]);

  React.useEffect(() => () => clearTick(), [clearTick]);

  return { phase, secondsRemaining, progress: Math.min(progress, 1), start, stop, isRunning };
}
