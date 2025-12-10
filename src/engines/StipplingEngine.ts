import { QualityLevel } from '../utils/canvas';
import { StipplingSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

export class StipplingEngine extends BaseEngine<StipplingSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: StipplingSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    const bg = settings.invert ? '#000' : '#fff';
    const fg = settings.invert ? '#fff' : '#000';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = fg;

    const totalDots = Math.floor(width * height * settings.density / 100);
    const attempts = totalDots * 3;

    for (let i = 0; i < attempts && i < totalDots * 5; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;

      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const idx = (iy * width + ix) * 4;

      const luma = calculateLuminance(data[idx], data[idx + 1], data[idx + 2]);
      const darkness = settings.invert ? luma / 255 : 1 - luma / 255;

      if (Math.random() < darkness) {
        const sizeRange = settings.maxSize - settings.minSize;
        const dotSize = settings.minSize + darkness * sizeRange;

        ctx.beginPath();
        ctx.arc(x, y, dotSize / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}
