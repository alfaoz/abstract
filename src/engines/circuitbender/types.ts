// Circuit bender wire types
export type WireSource = 'CONST0' | 'CONST1' | `W${number}`;
export type Direction = '•' | '←' | '→' | '↑' | '↓';
export type WireMapping = [WireSource, Direction];
export type Mapping3x8 = WireMapping[][]; // [3 channels][8 bits]

export interface RowMapping {
  wire: WireSource;
  dir: Direction;
}

export interface DecodedWire {
  type: 'const0' | 'const1' | 'wire';
  ch?: number;  // 0=R, 1=G, 2=B
  bit?: number; // 0-7
}

export interface DirectionOffset {
  dx: number;
  dy: number;
}
