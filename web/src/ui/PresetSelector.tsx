import React from 'react';
import { presets, getPresetByKey } from '../lib/presets';

interface Props {
  selected: string;
  onChange: (key: string) => void;
  onStart: () => void;
}

export function PresetSelector({ selected, onChange, onStart }: Props) {
  const p = getPresetByKey(selected);
  return (
    <div style={styles.wrap as React.CSSProperties}>
      <div style={styles.card as React.CSSProperties}>
        <label htmlFor="preset" style={styles.label as React.CSSProperties}>Choose your session</label>
        <select id="preset" value={selected} onChange={e => onChange(e.target.value)} style={styles.select as React.CSSProperties}>
          {presets.map((it) => (
            <option key={it.key} value={it.key}>{it.name}</option>
          ))}
        </select>
        <p style={styles.desc as React.CSSProperties}>{p.description}</p>
        <button style={styles.button as React.CSSProperties} onClick={onStart}>Start session</button>
      </div>
    </div>
  );
}

const styles = {
  wrap: { display: 'grid', justifyItems: 'center' },
  card: { background: 'rgba(15,23,42,0.6)', border: '1px solid #1e293b', padding: 16, borderRadius: 14, maxWidth: 520 },
  label: { display: 'block', color: '#cbd5e1', marginBottom: 8 },
  select: { width: '100%', padding: '10px 12px', borderRadius: 10, background: '#0b1220', border: '1px solid #334155', color: '#e2e8f0' },
  desc: { color: '#94a3b8', marginTop: 12, lineHeight: 1.5 },
  button: { marginTop: 12, background: '#22d3ee', color: '#041425', fontWeight: 700, padding: '10px 14px', borderRadius: 12, border: 'none', cursor: 'pointer' }
};
