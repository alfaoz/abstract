import { CANVAS_MAX_WIDTH } from '../constants';

export type QualityLevel = 'standard' | 'high' | 'original';

export interface ScaledDimensions {
  width: number;
  height: number;
  scale: number;
}

const getMaxWidth = (quality: QualityLevel): number => {
  switch (quality) {
    case 'standard':
      return CANVAS_MAX_WIDTH; // 1200px
    case 'high':
      return CANVAS_MAX_WIDTH * 2; // 2400px
    case 'original':
      return Infinity; // No limit
  }
};

export const calculateScaledDimensions = (
  image: HTMLImageElement,
  quality: QualityLevel = 'standard'
): ScaledDimensions => {
  const maxWidth = getMaxWidth(quality);

  if (image.width <= maxWidth) {
    // No scaling needed
    return {
      width: image.width,
      height: image.height,
      scale: 1
    };
  }

  const scale = maxWidth / image.width;
  return {
    width: maxWidth,
    height: image.height * scale,
    scale
  };
};

export const setupCanvas = (
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): CanvasRenderingContext2D => {
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d')!;
};

export const createOffscreenCanvas = (
  image: HTMLImageElement,
  width: number,
  height: number
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; imageData: ImageData } => {
  const offCanvas = document.createElement('canvas');
  offCanvas.width = width;
  offCanvas.height = height;
  const ctx = offCanvas.getContext('2d')!;
  ctx.drawImage(image, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);

  return { canvas: offCanvas, ctx, imageData };
};

export const calculateLuminance = (r: number, g: number, b: number): number => {
  return 0.299 * r + 0.587 * g + 0.114 * b;
};

export const getPixelIndex = (x: number, y: number, width: number): number => {
  return (y * width + x) * 4;
};

export const samplePixel = (
  data: Uint8ClampedArray,
  x: number,
  y: number,
  width: number
): { r: number; g: number; b: number; a: number; luma: number } => {
  const i = getPixelIndex(x, y, width);
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const a = data[i + 3];
  const luma = calculateLuminance(r, g, b);

  return { r, g, b, a, luma };
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};
