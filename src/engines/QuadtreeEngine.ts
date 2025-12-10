import { QualityLevel } from '../utils/canvas';
import { QuadtreeSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { calculateLuminance } from '../utils/canvas';

interface QuadNode {
  x: number;
  y: number;
  w: number;
  h: number;
  depth: number;
  color: { r: number; g: number; b: number };
  variance: number;
  children?: QuadNode[];
}

export class QuadtreeEngine extends BaseEngine<QuadtreeSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: QuadtreeSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    const { ctx, width, height, data } = this.setupStandardCanvas(canvas, image, quality);

    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);

    // Build quadtree
    const root: QuadNode = {
      x: 0,
      y: 0,
      w: width,
      h: height,
      depth: 0,
      color: { r: 0, g: 0, b: 0 },
      variance: 0
    };

    this.subdivide(root, data, width, height, settings);

    // Render quadtree
    this.renderNode(ctx, root, settings);
  }

  private subdivide(
    node: QuadNode,
    data: Uint8ClampedArray,
    imgWidth: number,
    imgHeight: number,
    settings: QuadtreeSettings
  ): void {
    // Calculate average color and variance for this region
    const stats = this.calculateRegionStats(data, node.x, node.y, node.w, node.h, imgWidth);
    node.color = stats.avgColor;
    node.variance = stats.variance;

    // Check if we should subdivide
    const shouldSubdivide =
      node.depth < settings.maxDepth &&
      node.w > 4 &&
      node.h > 4 &&
      stats.variance > settings.threshold;

    if (shouldSubdivide) {
      const halfW = Math.floor(node.w / 2);
      const halfH = Math.floor(node.h / 2);

      node.children = [
        { x: node.x, y: node.y, w: halfW, h: halfH, depth: node.depth + 1, color: { r: 0, g: 0, b: 0 }, variance: 0 },
        { x: node.x + halfW, y: node.y, w: node.w - halfW, h: halfH, depth: node.depth + 1, color: { r: 0, g: 0, b: 0 }, variance: 0 },
        { x: node.x, y: node.y + halfH, w: halfW, h: node.h - halfH, depth: node.depth + 1, color: { r: 0, g: 0, b: 0 }, variance: 0 },
        { x: node.x + halfW, y: node.y + halfH, w: node.w - halfW, h: node.h - halfH, depth: node.depth + 1, color: { r: 0, g: 0, b: 0 }, variance: 0 }
      ];

      for (const child of node.children) {
        this.subdivide(child, data, imgWidth, imgHeight, settings);
      }
    }
  }

  private calculateRegionStats(
    data: Uint8ClampedArray,
    x: number,
    y: number,
    w: number,
    h: number,
    imgWidth: number
  ): { avgColor: { r: number; g: number; b: number }; variance: number } {
    let rSum = 0, gSum = 0, bSum = 0;
    let lumaSum = 0;
    let lumaSquaredSum = 0;
    let count = 0;

    const step = Math.max(1, Math.floor(Math.min(w, h) / 8));

    for (let py = y; py < y + h; py += step) {
      for (let px = x; px < x + w; px += step) {
        const i = (Math.floor(py) * imgWidth + Math.floor(px)) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        rSum += r;
        gSum += g;
        bSum += b;

        const luma = calculateLuminance(r, g, b);
        lumaSum += luma;
        lumaSquaredSum += luma * luma;
        count++;
      }
    }

    if (count === 0) {
      return { avgColor: { r: 0, g: 0, b: 0 }, variance: 0 };
    }

    const avgLuma = lumaSum / count;
    const variance = (lumaSquaredSum / count) - (avgLuma * avgLuma);

    return {
      avgColor: {
        r: Math.floor(rSum / count),
        g: Math.floor(gSum / count),
        b: Math.floor(bSum / count)
      },
      variance: Math.sqrt(Math.max(0, variance))
    };
  }

  private renderNode(ctx: CanvasRenderingContext2D, node: QuadNode, settings: QuadtreeSettings): void {
    if (node.children) {
      for (const child of node.children) {
        this.renderNode(ctx, child, settings);
      }
    } else {
      // Leaf node - render it
      if (settings.fillMode !== 'none') {
        const { r, g, b } = node.color;
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(node.x, node.y, node.w, node.h);
      }

      if (settings.strokeWidth > 0) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = settings.strokeWidth;
        ctx.strokeRect(node.x, node.y, node.w, node.h);
      }
    }
  }
}
