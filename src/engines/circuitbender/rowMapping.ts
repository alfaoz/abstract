import type { Mapping3x8, RowMapping } from './types';

/**
 * Convert 3x8 channel-based mapping to 24-row flat structure
 * Used for UI representation (24 rows = R0-R7, G0-G7, B0-B7)
 */
export function mapping3x8ToRows(mapping: Mapping3x8): RowMapping[] {
  const rows: RowMapping[] = [];

  for (let ch = 0; ch < 3; ch++) {
    for (let bit = 0; bit < 8; bit++) {
      const [wire, dir] = mapping[ch][bit];
      rows.push({ wire, dir });
    }
  }

  return rows;
}

/**
 * Convert 24-row flat structure back to 3x8 channel-based mapping
 * Used to apply UI changes back to engine format
 */
export function rowsToMapping3x8(rows: RowMapping[]): Mapping3x8 {
  if (rows.length !== 24) {
    throw new Error('Row mapping must have exactly 24 rows');
  }

  const mapping: Mapping3x8 = [[], [], []];

  for (let ch = 0; ch < 3; ch++) {
    mapping[ch] = [];
    for (let bit = 0; bit < 8; bit++) {
      const rowIdx = ch * 8 + bit;
      const row = rows[rowIdx];
      mapping[ch][bit] = [row.wire, row.dir];
    }
  }

  return mapping;
}

/**
 * Deep copy a mapping to avoid mutation
 */
export function deepCopyMapping(mapping: Mapping3x8): Mapping3x8 {
  return mapping.map(channel =>
    channel.map(([wire, dir]) => [wire, dir] as [typeof wire, typeof dir])
  ) as Mapping3x8;
}
