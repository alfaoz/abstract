import type { WireSource, Direction, Mapping3x8, DecodedWire, DirectionOffset } from './types';

/**
 * Decode a wire name into source type, channel, and bit position
 */
export function decodeWire(name: WireSource): DecodedWire {
  if (name === 'CONST0') {
    return { type: 'const0' };
  }
  if (name === 'CONST1') {
    return { type: 'const1' };
  }

  // Parse W1-W24
  if (name.startsWith('W')) {
    const idx = parseInt(name.substring(1), 10);
    if (isNaN(idx) || idx < 1 || idx > 24) {
      throw new Error(`Invalid wire name: ${name}`);
    }
    const ch = Math.floor((idx - 1) / 8); // 0=R, 1=G, 2=B
    const bit = (idx - 1) % 8;
    return { type: 'wire', ch, bit };
  }

  throw new Error(`Unknown wire name: ${name}`);
}

/**
 * Map direction symbol to pixel offset (dx, dy)
 */
export function directionToOffset(symbol: Direction): DirectionOffset {
  switch (symbol) {
    case '•': return { dx: 0, dy: 0 };   // current pixel
    case '←': return { dx: -1, dy: 0 };  // left
    case '→': return { dx: 1, dy: 0 };   // right
    case '↑': return { dx: 0, dy: -1 };  // up
    case '↓': return { dx: 0, dy: 1 };   // down
    default: return { dx: 0, dy: 0 };
  }
}

/**
 * Apply bit-level wiring with neighbor sampling
 *
 * Takes input image data and rewires RGB channel bits according to mapping.
 * Each output bit can be sourced from any input channel bit, with optional
 * neighbor pixel sampling.
 *
 * @param data - Input image data (RGBA, width*height*4 length)
 * @param width - Image width
 * @param height - Image height
 * @param mapping - 3x8 wire mapping [channel][bit] = [source, direction]
 * @returns New image data with wiring applied
 */
export function applyWiring(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  mapping: Mapping3x8
): Uint8ClampedArray {
  // Create separate channel arrays for easier bit manipulation
  const R = new Uint8Array(width * height);
  const G = new Uint8Array(width * height);
  const B = new Uint8Array(width * height);

  // Extract RGB channels from RGBA data
  for (let i = 0; i < width * height; i++) {
    R[i] = data[i * 4];
    G[i] = data[i * 4 + 1];
    B[i] = data[i * 4 + 2];
  }

  const inputs = [R, G, B];
  const outputs = [
    new Uint8Array(width * height),
    new Uint8Array(width * height),
    new Uint8Array(width * height)
  ];

  // Process each output channel and bit
  for (let outCh = 0; outCh < 3; outCh++) {       // 0=R', 1=G', 2=B'
    for (let outBit = 0; outBit < 8; outBit++) {  // bit position 0-7
      const [wireName, dirSymbol] = mapping[outCh][outBit];
      const decoded = decodeWire(wireName);

      // Handle constant wires
      if (decoded.type === 'const0') {
        continue; // bits are already 0
      }
      if (decoded.type === 'const1') {
        // Set this bit high for all pixels
        for (let i = 0; i < width * height; i++) {
          outputs[outCh][i] |= (1 << outBit);
        }
        continue;
      }

      // Handle wire connections
      const { ch: srcCh, bit: srcBit } = decoded;
      if (srcCh === undefined || srcBit === undefined) {
        throw new Error('Invalid wire decoding');
      }

      const { dx, dy } = directionToOffset(dirSymbol);
      const srcArr = inputs[srcCh];

      // Process each pixel
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const dstIdx = y * width + x;

          // Sample from neighbor (with wrapping)
          let srcX = x + dx;
          let srcY = y + dy;

          // Wrap coordinates (matches Python's np.roll behavior)
          if (srcX < 0) srcX += width;
          if (srcX >= width) srcX -= width;
          if (srcY < 0) srcY += height;
          if (srcY >= height) srcY -= height;

          const srcIdx = srcY * width + srcX;

          // Extract source bit and write to output bit
          const bitValue = (srcArr[srcIdx] >> srcBit) & 1;
          if (bitValue) {
            outputs[outCh][dstIdx] |= (1 << outBit);
          }
        }
      }
    }
  }

  // Pack RGB back into RGBA format
  const result = new Uint8ClampedArray(data.length);
  for (let i = 0; i < width * height; i++) {
    result[i * 4] = outputs[0][i];     // R
    result[i * 4 + 1] = outputs[1][i]; // G
    result[i * 4 + 2] = outputs[2][i]; // B
    result[i * 4 + 3] = data[i * 4 + 3]; // preserve alpha
  }

  return result;
}
