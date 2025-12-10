export interface RenderSettings {
  [key: string]: any;
}

export interface BitmapperSettings extends RenderSettings {
  resolution: number;
  threshold: number;
  color: string;
}

export interface HalftoneSettings extends RenderSettings {
  spacing: number;
  intensity: number;
  blackLevel: number;
}

export interface GlyphSettings extends RenderSettings {
  resolution: number;
  contrast: number;
  chars: string;
  invert: boolean;
}

export interface PlotterSettings extends RenderSettings {
  spacing: number;
  amplitude: number;
  invert: boolean;
  thickness: number;
}

export interface DiffusionSettings extends RenderSettings {
  threshold: number;
  errorBleed: number;
  pattern: 'floyd' | 'atkinson' | 'lite';
}

export interface PixelSortSettings extends RenderSettings {
  threshold: number;
  direction: 'horizontal' | 'vertical';
  sortBy: 'brightness' | 'hue' | 'saturation';
  reverse: boolean;
}

export interface StipplingSettings extends RenderSettings {
  density: number;
  minSize: number;
  maxSize: number;
  invert: boolean;
}

export interface ChromaticSettings extends RenderSettings {
  offsetX: number;
  offsetY: number;
  blurAmount: number;
}

export interface SpiralSettings extends RenderSettings {
  spacing: number;
  thickness: number;
  tightness: number;
  invert: boolean;
}

export interface QuadtreeSettings extends RenderSettings {
  maxDepth: number;
  threshold: number;
  strokeWidth: number;
  fillMode: 'average' | 'center' | 'none';
}

export interface OldCBSettings extends RenderSettings {
  intensity: number;
  seed: number;
}

export interface CircuitBenderSettings extends RenderSettings {
  preset: 'default' | 'what' | 'what1';
  liveUpdate: boolean;
  useCustomMapping: boolean;
  customMapping: any; // Mapping3x8 from circuitbender module
  patchbayOpen: boolean;
}

export interface CirclePackSettings extends RenderSettings {
  minRadius: number;
  maxRadius: number;
  attempts: number;
  threshold: number;
  invert: boolean;
}

export type ToolType = 'bitmapper' | 'halftone' | 'glyph' | 'plotter' | 'diffusion' | 'pixelsort' | 'stippling' | 'chromatic' | 'spiral' | 'quadtree' | 'oldcb' | 'circuitbender' | 'circlepack';

export interface ImageDimensions {
  w: number;
  h: number;
}

export interface RenderEngine<T extends RenderSettings> {
  render: (canvas: HTMLCanvasElement, image: HTMLImageElement, settings: T) => void;
}
