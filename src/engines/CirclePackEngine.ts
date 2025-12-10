import { QualityLevel } from '../utils/canvas';
import { CirclePackSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

interface Circle {
  x: number;
  y: number;
  r: number;
}

export class CirclePackEngine extends BaseEngine<CirclePackSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: CirclePackSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    const circles: Circle[] = [];
    const { minRadius, maxRadius, attempts } = settings;

    // Pack circles based on image brightness
    for (let i = 0; i < attempts; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;

      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const idx = (iy * width + ix) * 4;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const luma = calculateLuminance(r, g, b);

      const darkness = settings.invert ? luma / 255 : 1 - luma / 255;
      const targetRadius = minRadius + darkness * (maxRadius - minRadius);

      // Find max radius that doesn't overlap
      let radius = targetRadius;
      for (const circle of circles) {
        const dist = Math.sqrt((x - circle.x) ** 2 + (y - circle.y) ** 2);
        const maxR = dist - circle.r - 1;
        if (maxR < radius) {
          radius = maxR;
        }
      }

      radius = Math.min(radius, x, y, width - x, height - y);

      if (radius >= minRadius) {
        circles.push({ x, y, r: radius });
      }
    }

    // Render using metaball field
    const threshold = settings.threshold / 100;
    const outputData = ctx.createImageData(width, height);
    const out = outputData.data;

    const fgColor = settings.invert ? { r: 255, g: 255, b: 255 } : { r: 0, g: 0, b: 0 };
    const bgColor = settings.invert ? { r: 0, g: 0, b: 0 } : { r: 255, g: 255, b: 255 };

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;

        // Calculate metaball field value
        let sum = 0;
        for (const circle of circles) {
          const dx = x - circle.x;
          const dy = y - circle.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0) {
            sum += (circle.r * circle.r) / distSq;
          } else {
            sum = 999;
            break;
          }
        }

        if (sum > threshold) {
          out[i] = fgColor.r;
          out[i + 1] = fgColor.g;
          out[i + 2] = fgColor.b;
        } else {
          out[i] = bgColor.r;
          out[i + 1] = bgColor.g;
          out[i + 2] = bgColor.b;
        }
        out[i + 3] = 255;
      }
    }

    ctx.putImageData(outputData, 0, 0);
  }
}
