import { BitmapperEngine } from './BitmapperEngine';
import { HalftoneEngine } from './HalftoneEngine';
import { GlyphEngine } from './GlyphEngine';
import { PlotterEngine } from './PlotterEngine';
import { DiffusionEngine } from './DiffusionEngine';
import { PixelSortEngine } from './PixelSortEngine';
import { StipplingEngine } from './StipplingEngine';
import { ChromaticEngine } from './ChromaticEngine';
import { SpiralEngine } from './SpiralEngine';
import { QuadtreeEngine } from './QuadtreeEngine';
import { OldCBEngine } from './OldCBEngine';
import { CircuitBenderEngine } from './CircuitBenderEngine';
import { CirclePackEngine } from './CirclePackEngine';
export const engines = {
  bitmapper: new BitmapperEngine(),
  halftone: new HalftoneEngine(),
  glyph: new GlyphEngine(),
  plotter: new PlotterEngine(),
  diffusion: new DiffusionEngine(),
  pixelsort: new PixelSortEngine(),
  stippling: new StipplingEngine(),
  chromatic: new ChromaticEngine(),
  spiral: new SpiralEngine(),
  quadtree: new QuadtreeEngine(),
  oldcb: new OldCBEngine(),
  circuitbender: new CircuitBenderEngine(),
  circlepack: new CirclePackEngine()
};

export * from './BitmapperEngine';
export * from './HalftoneEngine';
export * from './GlyphEngine';
export * from './PlotterEngine';
export * from './DiffusionEngine';
export * from './PixelSortEngine';
export * from './StipplingEngine';
export * from './ChromaticEngine';
export * from './SpiralEngine';
export * from './QuadtreeEngine';
export * from './OldCBEngine';
export * from './CircuitBenderEngine';
export * from './CirclePackEngine';
