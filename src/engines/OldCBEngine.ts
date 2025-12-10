import { QualityLevel } from '../utils/canvas';
import { OldCBSettings } from '../types';
import { BaseEngine } from './BaseEngine';

export class OldCBEngine extends BaseEngine<OldCBSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: OldCBSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, imageData } = this.setupStandardCanvas(canvas, image, quality);
    const data = imageData.data;

    const rng = this.seededRandom(settings.seed);
    const intensity = settings.intensity / 100;

    this.applyInterlace(data, width, height, intensity, rng);

    ctx.putImageData(imageData, 0, 0);
  }

  private seededRandom(seed: number): () => number {
    return () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
  }

  // Interlace - even/odd row timing failure
  private applyInterlace(data: Uint8ClampedArray, width: number, height: number, intensity: number, rng: () => number): void {
    const copy = new Uint8ClampedArray(data);
    const shiftAmount = Math.floor(intensity * 30) + 1;
    const corruptEven = rng() > 0.5;

    for (let y = 0; y < height; y++) {
      const isTargetRow = corruptEven ? (y % 2 === 0) : (y % 2 === 1);

      if (isTargetRow) {
        for (let x = 0; x < width; x++) {
          const dstIdx = (y * width + x) * 4;
          const srcX = (x + shiftAmount) % width;
          const srcIdx = (y * width + srcX) * 4;

          data[dstIdx] = copy[srcIdx];
          data[dstIdx + 1] = copy[srcIdx + 1];
          data[dstIdx + 2] = copy[srcIdx + 2];
        }
      }
    }

    // Row doubling at higher intensity
    if (intensity > 0.5) {
      const doubleStart = Math.floor(rng() * height * 0.5);
      const doubleLength = Math.floor(intensity * 50);

      for (let y = doubleStart; y < Math.min(doubleStart + doubleLength, height - 1); y += 2) {
        for (let x = 0; x < width; x++) {
          const srcIdx = (y * width + x) * 4;
          const dstIdx = ((y + 1) * width + x) * 4;

          data[dstIdx] = data[srcIdx];
          data[dstIdx + 1] = data[srcIdx + 1];
          data[dstIdx + 2] = data[srcIdx + 2];
        }
      }
    }
  }
}
