import React from 'react';
import { getPresetByKey } from '../lib/presets';
import { useBreath } from '../lib/useBreath';

interface Props {
  presetKey: string;
  onExit: () => void;
}

export function SessionScreen({ presetKey, onExit }: Props) {
  const preset = getPresetByKey(presetKey);
  const { phase, secondsRemaining, progress, start, stop, isRunning } = useBreath(preset);

  React.useEffect(() => {
    start();
    return () => stop();
  }, [start, stop]);

  return (
    <div style={styles.wrap as React.CSSProperties}>
      <div style={styles.visual as React.CSSProperties} aria-live="polite" aria-label={`Phase: ${phase}`}>
        <div style={{ ...styles.circle, transform: `scale(${0.8 + 0.2 * progress})` }} />
      </div>

      <div style={styles.info as React.CSSProperties}>
        <div style={styles.phase as React.CSSProperties}>{phase.toUpperCase()}</div>
        <div style={styles.timer as React.CSSProperties}>{secondsRemaining.toFixed(0)}s</div>
      </div>

      <div style={styles.controls as React.CSSProperties}>
        <button style={styles.button as React.CSSProperties} onClick={isRunning ? stop : start}>
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        <button style={{ ...styles.button, background: 'transparent', border: '1px solid #334155' } as React.CSSProperties} onClick={onExit}>
          End session
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrap: { display: 'grid', gap: 20, justifyItems: 'center' },
  visual: { width: 240, height: 240, display: 'grid', placeItems: 'center' },
  circle: {
    width: 200, height: 200, borderRadius: '50%',
    background: 'radial-gradient(50% 50% at 50% 50%, #60a5fa, #0ea5e9 70%, rgba(14,165,233,0.2) 100%)',
    transition: 'transform 0.2s linear',
    boxShadow: '0 10px 40px rgba(14,165,233,0.35)'
  },
  info: { textAlign: 'center' },
  phase: { letterSpacing: 1, color: '#cbd5e1', fontSize: 12 },
  timer: { fontSize: 48, fontWeight: 600, color: '#f8fafc' },
  controls: { display: 'flex', gap: 12 },
  button: {
    background: 'linear-gradient(180deg, #22d3ee, #0284c7)',
    color: '#041425',
    fontWeight: 700,
    padding: '10px 14px',
    borderRadius: 12,
    border: 'none',
    cursor: 'pointer'
  }
};
