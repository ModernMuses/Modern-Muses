import React from 'react';
import { SessionScreen } from './SessionScreen';
import { PresetSelector } from './PresetSelector';

export function App() {
  const [presetKey, setPresetKey] = React.useState<string>('release');
  const [running, setRunning] = React.useState<boolean>(false);

  return (
    <div style={styles.container as React.CSSProperties}>
      <header style={styles.header as React.CSSProperties}>
        <h1 style={styles.h1 as React.CSSProperties}>LunaBreath</h1>
        <p style={styles.tagline as React.CSSProperties}>Gentle breathing to release and restore</p>
      </header>
      <main style={styles.main as React.CSSProperties}>
        {!running && (
          <PresetSelector selected={presetKey} onChange={setPresetKey} onStart={() => setRunning(true)} />
        )}
        {running && (
          <SessionScreen presetKey={presetKey} onExit={() => setRunning(false)} />
        )}
      </main>
      <footer style={styles.footer as React.CSSProperties}>
        <small>© {new Date().getFullYear()} LunaBreath</small>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100%',
    display: 'grid',
    gridTemplateRows: 'auto 1fr auto',
  },
  header: { padding: '24px 20px 8px' },
  h1: { margin: 0, fontSize: 22, letterSpacing: 1, color: '#f1f5f9' },
  tagline: { margin: '6px 0 0', color: '#cbd5e1', fontSize: 14 },
  main: { padding: 20 },
  footer: { padding: 16, textAlign: 'center', color: '#94a3b8' },
};
