import { QualityLevel } from '../utils/canvas';
import { BitmapperSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

export class BitmapperEngine extends BaseEngine<BitmapperSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: BitmapperSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    const blockSize = Math.max(4, Math.floor(width / settings.resolution));

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = settings.color;

    for (let y = 0; y < height; y += blockSize) {
      for (let x = 0; x < width; x += blockSize) {
        const { shouldDraw } = this.analyzeBlock(
          data,
          x,
          y,
          blockSize,
          width,
          height,
          settings.threshold
        );

        if (shouldDraw) {
          ctx.fillRect(x, y, blockSize, blockSize);
        }
      }
    }
  }

  private analyzeBlock(
    data: Uint8ClampedArray,
    startX: number,
    startY: number,
    blockSize: number,
    width: number,
    height: number,
    threshold: number
  ): { avgLuma: number; avgAlpha: number; shouldDraw: boolean } {
    let lumaSum = 0;
    let aSum = 0;
    let count = 0;
    const step = Math.max(1, Math.floor(blockSize / 4));

    for (let dy = 0; dy < blockSize; dy += step) {
      for (let dx = 0; dx < blockSize; dx += step) {
        const nx = startX + dx;
        const ny = startY + dy;

        if (nx < width && ny < height) {
          const i = (ny * width + nx) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          lumaSum += calculateLuminance(r, g, b);
          aSum += a;
          count++;
        }
      }
    }

    if (count === 0) {
      return { avgLuma: 0, avgAlpha: 0, shouldDraw: false };
    }

    const avgLuma = lumaSum / count;
    const avgAlpha = aSum / count;

    let shouldDraw = false;
    if (avgAlpha > 50) {
      if (avgLuma < threshold) shouldDraw = true;
      if (avgAlpha < 250 && avgAlpha > 20) shouldDraw = true;
    }

    return { avgLuma, avgAlpha, shouldDraw };
  }
}
