import { QualityLevel } from '../utils/canvas';
import { ChromaticSettings } from '../types';
import { BaseEngine } from './BaseEngine';

export class ChromaticEngine extends BaseEngine<ChromaticSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: ChromaticSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, imageData } = this.setupStandardCanvas(canvas, image, quality);
    const srcData = imageData.data;

    const outputData = ctx.createImageData(width, height);
    const dst = outputData.data;

    const { offsetX, offsetY, blurAmount } = settings;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;

        // Red channel - offset in one direction
        const rX = Math.floor(x - offsetX);
        const rY = Math.floor(y - offsetY);
        const rSample = this.sampleChannel(srcData, rX, rY, width, height, 0, blurAmount);

        // Green channel - stays in place
        const gSample = this.sampleChannel(srcData, x, y, width, height, 1, 0);

        // Blue channel - offset in opposite direction
        const bX = Math.floor(x + offsetX);
        const bY = Math.floor(y + offsetY);
        const bSample = this.sampleChannel(srcData, bX, bY, width, height, 2, blurAmount);

        dst[i] = rSample;
        dst[i + 1] = gSample;
        dst[i + 2] = bSample;
        dst[i + 3] = srcData[i + 3];
      }
    }

    ctx.putImageData(outputData, 0, 0);
  }

  private sampleChannel(
    data: Uint8ClampedArray,
    x: number,
    y: number,
    width: number,
    height: number,
    channel: number,
    blur: number
  ): number {
    if (blur <= 0) {
      const cx = Math.max(0, Math.min(width - 1, x));
      const cy = Math.max(0, Math.min(height - 1, y));
      const i = (cy * width + cx) * 4;
      return data[i + channel];
    }

    let sum = 0;
    let count = 0;
    const radius = Math.ceil(blur);

    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const sx = Math.max(0, Math.min(width - 1, x + dx));
        const sy = Math.max(0, Math.min(height - 1, y + dy));
        const i = (sy * width + sx) * 4;
        sum += data[i + channel];
        count++;
      }
    }

    return Math.round(sum / count);
  }
}
