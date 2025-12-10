import { QualityLevel } from '../utils/canvas';
import { HalftoneSettings } from '../types';
import { BaseEngine } from './BaseEngine';

interface CMYKChannel {
  color: string;
  angle: number;
  key: 'c' | 'm' | 'y' | 'k';
}

export class HalftoneEngine extends BaseEngine<HalftoneSettings> {
  private readonly channels: CMYKChannel[] = [
    { color: 'cyan',    angle: 15, key: 'c' },
    { color: 'magenta', angle: 75, key: 'm' },
    { color: 'yellow',  angle: 0,  key: 'y' },
    { color: 'black',   angle: 45, key: 'k' }
  ];

  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: HalftoneSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'multiply';

    const spacing = parseInt(settings.spacing.toString());
    const maxRadius = spacing / 2 * settings.intensity;

    this.channels.forEach(channel => {
      this.renderChannel(ctx, data, width, height, channel, spacing, maxRadius, settings.blackLevel);
    });

    ctx.globalCompositeOperation = 'source-over';
  }

  private renderChannel(
    ctx: CanvasRenderingContext2D,
    data: Uint8ClampedArray,
    width: number,
    height: number,
    channel: CMYKChannel,
    spacing: number,
    maxRadius: number,
    blackLevel: number
  ): void {
    ctx.save();
    ctx.fillStyle = channel.color;
    ctx.translate(width / 2, height / 2);

    const rad = (channel.angle * Math.PI) / 180;
    ctx.rotate(rad);

    const diag = Math.sqrt(width * width + height * height);
    const limit = diag / 2;
    const start = Math.floor(-limit / spacing) * spacing;

    for (let y = start; y < limit; y += spacing) {
      for (let x = start; x < limit; x += spacing) {
        const srcX = (x * Math.cos(rad) - y * Math.sin(rad)) + width / 2;
        const srcY = (x * Math.sin(rad) + y * Math.cos(rad)) + height / 2;

        if (srcX >= 0 && srcX < width && srcY >= 0 && srcY < height) {
          const idx = (Math.floor(srcY) * width + Math.floor(srcX)) * 4;
          const intensity = this.calculateChannelIntensity(
            data[idx],
            data[idx + 1],
            data[idx + 2],
            channel.key,
            blackLevel
          );

          if (intensity > 0.02) {
            const radius = Math.max(0, intensity * maxRadius);
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    ctx.restore();
  }

  private calculateChannelIntensity(
    r: number,
    g: number,
    b: number,
    channelKey: 'c' | 'm' | 'y' | 'k',
    blackLevel: number
  ): number {
    let c = 1 - (r / 255);
    let m = 1 - (g / 255);
    let y = 1 - (b / 255);
    let k = Math.min(c, m, y) * blackLevel;

    c = (c - k) / (1 - k || 0.1);
    m = (m - k) / (1 - k || 0.1);
    y = (y - k) / (1 - k || 0.1);

    const intensityMap: Record<typeof channelKey, number> = { c, m, y, k };
    return intensityMap[channelKey];
  }
}
