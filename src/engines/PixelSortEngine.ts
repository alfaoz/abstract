import { QualityLevel } from '../utils/canvas';
import { PixelSortSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

interface Pixel {
  r: number;
  g: number;
  b: number;
  a: number;
  value: number;
}

export class PixelSortEngine extends BaseEngine<PixelSortSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: PixelSortSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, imageData } = this.setupStandardCanvas(canvas, image, quality);
    const data = imageData.data;

    if (settings.direction === 'horizontal') {
      for (let y = 0; y < height; y++) {
        this.sortRow(data, y, width, settings);
      }
    } else {
      for (let x = 0; x < width; x++) {
        this.sortColumn(data, x, width, height, settings);
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }

  private getPixelValue(r: number, g: number, b: number, sortBy: PixelSortSettings['sortBy']): number {
    if (sortBy === 'brightness') {
      return calculateLuminance(r, g, b);
    } else if (sortBy === 'hue') {
      return this.rgbToHue(r, g, b);
    } else {
      return this.rgbToSaturation(r, g, b);
    }
  }

  private rgbToHue(r: number, g: number, b: number): number {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;

    if (d === 0) return 0;

    let h = 0;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;

    return h * 60;
  }

  private rgbToSaturation(r: number, g: number, b: number): number {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;

    if (max === min) return 0;

    const d = max - min;
    return l > 0.5 ? d / (2 - max - min) : d / (max + min);
  }

  private sortRow(data: Uint8ClampedArray, y: number, width: number, settings: PixelSortSettings): void {
    const pixels: Pixel[] = [];

    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      pixels.push({ r, g, b, a, value: this.getPixelValue(r, g, b, settings.sortBy) });
    }

    const runs = this.findRuns(pixels, settings.threshold);

    for (const run of runs) {
      const segment = pixels.slice(run.start, run.end);
      segment.sort((a, b) => settings.reverse ? b.value - a.value : a.value - b.value);

      for (let j = 0; j < segment.length; j++) {
        pixels[run.start + j] = segment[j];
      }
    }

    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      data[i] = pixels[x].r;
      data[i + 1] = pixels[x].g;
      data[i + 2] = pixels[x].b;
      data[i + 3] = pixels[x].a;
    }
  }

  private sortColumn(data: Uint8ClampedArray, x: number, width: number, height: number, settings: PixelSortSettings): void {
    const pixels: Pixel[] = [];

    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      pixels.push({ r, g, b, a, value: this.getPixelValue(r, g, b, settings.sortBy) });
    }

    const runs = this.findRuns(pixels, settings.threshold);

    for (const run of runs) {
      const segment = pixels.slice(run.start, run.end);
      segment.sort((a, b) => settings.reverse ? b.value - a.value : a.value - b.value);

      for (let j = 0; j < segment.length; j++) {
        pixels[run.start + j] = segment[j];
      }
    }

    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * 4;
      data[i] = pixels[y].r;
      data[i + 1] = pixels[y].g;
      data[i + 2] = pixels[y].b;
      data[i + 3] = pixels[y].a;
    }
  }

  private findRuns(pixels: Pixel[], threshold: number): { start: number; end: number }[] {
    const runs: { start: number; end: number }[] = [];
    let inRun = false;
    let runStart = 0;

    for (let i = 0; i < pixels.length; i++) {
      const brightness = calculateLuminance(pixels[i].r, pixels[i].g, pixels[i].b);
      const aboveThreshold = brightness > threshold;

      if (aboveThreshold && !inRun) {
        inRun = true;
        runStart = i;
      } else if (!aboveThreshold && inRun) {
        inRun = false;
        if (i - runStart > 1) {
          runs.push({ start: runStart, end: i });
        }
      }
    }

    if (inRun && pixels.length - runStart > 1) {
      runs.push({ start: runStart, end: pixels.length });
    }

    return runs;
  }
}
