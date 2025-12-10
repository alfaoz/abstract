import type { Mapping3x8, WireSource, Direction } from './types';

/**
 * Build identity/default mapping: straight-through wiring
 * Out n gets Wn with current pixel direction (•)
 */
export function buildIdentityMapping(): Mapping3x8 {
  const mapping: Mapping3x8 = [[], [], []];

  for (let ch = 0; ch < 3; ch++) {
    mapping[ch] = [];
    for (let bit = 0; bit < 8; bit++) {
      const idx = ch * 8 + bit; // 0-23
      const wireName = `W${idx + 1}` as WireSource;
      mapping[ch][bit] = [wireName, '•'];
    }
  }

  return mapping;
}

/**
 * Preset "what": Cross-channel, neighbor-heavy wiring
 * R' from G, G' from B, B' from reversed R, with neighbor offsets
 */
export function buildPresetWhat(): Mapping3x8 {
  const mapping: Mapping3x8 = [[], [], []];

  // R' bits (Out 1-8): from G bits (W9-W16)
  mapping[0] = [];
  for (let bit = 0; bit < 8; bit++) {
    const wireIndex = 8 + bit + 1; // 9-16
    const direction: Direction = bit % 2 === 0 ? '•' : '←';
    mapping[0][bit] = [`W${wireIndex}` as WireSource, direction];
  }

  // G' bits (Out 9-16): from B bits (W17-W24)
  mapping[1] = [];
  for (let bit = 0; bit < 8; bit++) {
    const wireIndex = 16 + bit + 1; // 17-24
    const direction: Direction = bit < 4 ? '•' : '↓';
    mapping[1][bit] = [`W${wireIndex}` as WireSource, direction];
  }

  // B' bits (Out 17-24): from R bits reversed (W8-W1)
  mapping[2] = [];
  for (let bit = 0; bit < 8; bit++) {
    const srcBit = 7 - bit;
    const wireIndex = srcBit + 1; // 1-8
    const direction: Direction = bit % 2 === 0 ? '→' : '↑';
    mapping[2][bit] = [`W${wireIndex}` as WireSource, direction];
  }

  return mapping;
}

/**
 * Preset "what1": More chaotic wiring with constants mixed in
 */
export function buildPresetWhat1(): Mapping3x8 {
  const mapping: Mapping3x8 = [[], [], []];

  // R' bits
  mapping[0] = [
    ['CONST1', '•'],    // force LSB high
    ['W8', '•'],        // R bit 7
    ['W16', '←'],       // G bit 7 from left
    ['W24', '←'],       // B bit 7 from left
    ['W7', '→'],        // R bit 6 from right
    ['W15', '→'],       // G bit 6 from right
    ['W23', '→'],       // B bit 6 from right
    ['CONST0', '•']     // force MSB low
  ];

  // G' bits
  mapping[1] = [
    ['W3', '↑'],        // R bit 2 from above
    ['W11', '↑'],       // G bit 2 from above
    ['W19', '↑'],       // B bit 2 from above
    ['CONST0', '•'],
    ['W4', '↓'],        // R bit 3 from below
    ['W12', '↓'],       // G bit 3 from below
    ['W20', '↓'],       // B bit 3 from below
    ['CONST1', '•']
  ];

  // B' bits
  const dirsPattern: Direction[] = ['•', '←', '→', '↑', '↓', '←', '→', '•'];
  mapping[2] = [];
  for (let bit = 0; bit < 8; bit++) {
    const srcBit = (bit + 2) % 8;
    const wireIndex = 16 + srcBit + 1; // 17-24
    mapping[2][bit] = [`W${wireIndex}` as WireSource, dirsPattern[bit]];
  }

  return mapping;
}

/**
 * Get preset by name
 */
export function getPreset(name: 'default' | 'what' | 'what1'): Mapping3x8 {
  switch (name) {
    case 'default':
      return buildIdentityMapping();
    case 'what':
      return buildPresetWhat();
    case 'what1':
      return buildPresetWhat1();
    default:
      return buildIdentityMapping();
  }
}

/**
 * Get list of all available preset names
 */
export function getPresetNames(): ('default' | 'what' | 'what1')[] {
  return ['default', 'what', 'what1'];
}
