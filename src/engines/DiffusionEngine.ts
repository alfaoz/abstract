import { QualityLevel } from '../utils/canvas';
import { DiffusionSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { clamp } from '../utils/canvas';

export class DiffusionEngine extends BaseEngine<DiffusionSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: DiffusionSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, imageData } = this.setupStandardCanvas(canvas, image, quality);
    const data = imageData.data;

    this.applyDithering(data, width, height, settings);

    ctx.putImageData(imageData, 0, 0);
  }

  private applyDithering(
    data: Uint8ClampedArray,
    width: number,
    height: number,
    settings: DiffusionSettings
  ): void {
    const { threshold, errorBleed, pattern } = settings;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        const newPixel = gray < threshold ? 0 : 255;

        data[i] = newPixel;
        data[i + 1] = newPixel;
        data[i + 2] = newPixel;

        const quantError = (gray - newPixel) * errorBleed;
        this.distributeError(data, x, y, width, height, quantError, pattern);
      }
    }
  }

  private distributeError(
    data: Uint8ClampedArray,
    x: number,
    y: number,
    width: number,
    height: number,
    error: number,
    pattern: DiffusionSettings['pattern']
  ): void {
    const applyError = (dx: number, dy: number, factor: number) => {
      const nx = x + dx;
      const ny = y + dy;

      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const i = (ny * width + nx) * 4;
        const errorAmount = error * factor;

        data[i] = clamp(data[i] + errorAmount, 0, 255);
        data[i + 1] = clamp(data[i + 1] + errorAmount, 0, 255);
        data[i + 2] = clamp(data[i + 2] + errorAmount, 0, 255);
      }
    };

    if (pattern === 'floyd') {
      applyError(1, 0, 7 / 16);
      applyError(-1, 1, 3 / 16);
      applyError(0, 1, 5 / 16);
      applyError(1, 1, 1 / 16);
    } else if (pattern === 'atkinson') {
      applyError(1, 0, 1 / 8);
      applyError(2, 0, 1 / 8);
      applyError(-1, 1, 1 / 8);
      applyError(0, 1, 1 / 8);
      applyError(1, 1, 1 / 8);
      applyError(0, 2, 1 / 8);
    } else if (pattern === 'lite') {
      applyError(1, 0, 0.5);
      applyError(0, 1, 0.5);
    }
  }
}
