export type BreathPreset = {
  key: string;
  name: string;
  description: string;
  cycle: { inhale: number; hold: number; exhale: number; pause: number };
  totalMinutes: number;
  audio?: boolean;
  haptics?: boolean;
};

export const presets: BreathPreset[] = [
  {
    key: 'release',
    name: 'Release tension (4-2-6)',
    description: 'Unwind after a long day. Inhale 4, hold 2, exhale 6, pause 2. Gentle and calming, great for evening reset.',
    cycle: { inhale: 4, hold: 2, exhale: 6, pause: 2 },
    totalMinutes: 5,
    audio: true,
    haptics: true,
  },
  {
    key: 'focus',
    name: 'Find focus (4-4-4-4)',
    description: 'Even, steady rhythm to clear the mind. Box breathing for present-moment focus.',
    cycle: { inhale: 4, hold: 4, exhale: 4, pause: 4 },
    totalMinutes: 3,
    audio: false,
    haptics: true,
  },
  {
    key: 'sleep',
    name: 'Sleep ease (4-7-8)',
    description: 'Ease into sleep with a lengthened exhale. Inhale 4, hold 7, exhale 8.',
    cycle: { inhale: 4, hold: 7, exhale: 8, pause: 0 },
    totalMinutes: 5,
    audio: true,
    haptics: false,
  }
];

export function getPresetByKey(key: string): BreathPreset {
  const p = presets.find(p => p.key === key);
  return p ?? presets[0];
}
