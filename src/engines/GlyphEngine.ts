import { QualityLevel } from '../utils/canvas';
import { GlyphSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance, clamp } from '../utils/canvas';

export class GlyphEngine extends BaseEngine<GlyphSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: GlyphSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    const bg = settings.invert ? '#fff' : '#000';
    const fg = settings.invert ? '#000' : '#fff';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = fg;

    const fontSize = Math.max(6, settings.resolution);
    ctx.font = `${fontSize}px monospace`;
    ctx.textBaseline = 'top';

    const chars = settings.chars || ' .:-=+*#%@';
    const contrastFactor = (259 * (settings.contrast + 255)) / (255 * (259 - settings.contrast));

    for (let y = 0; y < height; y += fontSize) {
      for (let x = 0; x < width; x += fontSize * 0.6) {
        const avgLuma = this.calculateAreaLuminance(data, x, y, fontSize, width, height);
        const adjustedLuma = this.applyContrast(avgLuma, contrastFactor);
        const char = this.selectCharacter(adjustedLuma, chars);

        ctx.fillText(char, x, y);
      }
    }
  }

  private calculateAreaLuminance(
    data: Uint8ClampedArray,
    startX: number,
    startY: number,
    fontSize: number,
    width: number,
    height: number
  ): number {
    let lumaSum = 0;
    let count = 0;

    for (let dy = 0; dy < fontSize; dy += 2) {
      for (let dx = 0; dx < fontSize * 0.6; dx += 2) {
        const nx = Math.floor(startX + dx);
        const ny = Math.floor(startY + dy);

        if (nx < width && ny < height) {
          const i = (ny * width + nx) * 4;
          lumaSum += calculateLuminance(data[i], data[i + 1], data[i + 2]);
          count++;
        }
      }
    }

    return count === 0 ? 0 : lumaSum / count;
  }

  private applyContrast(luma: number, contrastFactor: number): number {
    const adjusted = contrastFactor * (luma - 128) + 128;
    return clamp(adjusted, 0, 255);
  }

  private selectCharacter(luma: number, chars: string): string {
    const charIndex = Math.min(
      chars.length - 1,
      Math.floor((luma / 255) * chars.length)
    );
    return chars[charIndex];
  }
}
