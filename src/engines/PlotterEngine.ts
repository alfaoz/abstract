import { QualityLevel } from '../utils/canvas';
import { PlotterSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

export class PlotterEngine extends BaseEngine<PlotterSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: PlotterSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    const bg = settings.invert ? '#000' : '#fff';
    const stroke = settings.invert ? '#fff' : '#000';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = settings.thickness || 1;

    const spacing = Math.max(4, settings.spacing);
    const amplitude = settings.amplitude;

    this.drawWaveLines(ctx, data, width, height, spacing, amplitude);
  }

  private drawWaveLines(
    ctx: CanvasRenderingContext2D,
    data: Uint8ClampedArray,
    width: number,
    height: number,
    spacing: number,
    amplitude: number
  ): void {
    for (let y = spacing; y < height; y += spacing) {
      ctx.beginPath();

      for (let x = 0; x < width; x++) {
        const i = (Math.floor(y) * width + x) * 4;
        const luma = calculateLuminance(data[i], data[i + 1], data[i + 2]);
        const offset = ((255 - luma) / 255) * amplitude;

        if (x === 0) {
          ctx.moveTo(x, y - offset);
        } else {
          ctx.lineTo(x, y - offset);
        }
      }

      ctx.stroke();
    }
  }
}
