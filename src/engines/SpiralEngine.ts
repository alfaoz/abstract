import { QualityLevel } from '../utils/canvas';
import { SpiralSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

export class SpiralEngine extends BaseEngine<SpiralSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: SpiralSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    const bg = settings.invert ? '#000' : '#fff';
    const stroke = settings.invert ? '#fff' : '#000';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = stroke;
    ctx.lineCap = 'round';

    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.sqrt(centerX * centerX + centerY * centerY);

    const spacing = settings.spacing;
    const tightness = settings.tightness;
    const baseThickness = settings.thickness;

    ctx.beginPath();

    let theta = 0;
    let prevX = centerX;
    let prevY = centerY;
    let first = true;

    while (true) {
      const r = spacing * theta / (2 * Math.PI) * tightness;

      if (r > maxRadius) break;

      const x = centerX + r * Math.cos(theta);
      const y = centerY + r * Math.sin(theta);

      const ix = Math.floor(Math.max(0, Math.min(width - 1, x)));
      const iy = Math.floor(Math.max(0, Math.min(height - 1, y)));
      const idx = (iy * width + ix) * 4;

      const luma = calculateLuminance(data[idx], data[idx + 1], data[idx + 2]);
      const darkness = settings.invert ? luma / 255 : 1 - luma / 255;
      const lineWidth = baseThickness + darkness * baseThickness * 3;

      ctx.lineWidth = lineWidth;

      if (first) {
        ctx.moveTo(x, y);
        first = false;
      } else {
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      prevX = x;
      prevY = y;
      theta += 0.1;
    }
  }
}
