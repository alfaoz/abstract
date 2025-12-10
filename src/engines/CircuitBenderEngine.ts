import { CircuitBenderSettings } from '../types';
import { BaseEngine } from './BaseEngine';
import { QualityLevel } from '../utils/canvas';
import { applyWiring, getPreset } from './circuitbender';

/**
 * CircuitBender Engine - Bit-level RGB channel wiring with neighbor sampling
 *
 * Implements a virtual patchbay that routes individual RGB channel bits
 * to output positions, with optional neighbor pixel sampling in 4 directions.
 */
export class CircuitBenderEngine extends BaseEngine<CircuitBenderSettings> {
  render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: CircuitBenderSettings, quality: QualityLevel = 'standard'): void {
    if (!image || !canvas) return;

    // Get standard canvas setup with image data
    const { ctx, width, height, imageData } = this.setupStandardCanvas(canvas, image, quality);

    // Don't process if patchbay is open and live update is off
    // (This allows user to edit without constant re-rendering)
    if (settings.patchbayOpen && !settings.liveUpdate) {
      ctx.putImageData(imageData, 0, 0);
      return;
    }

    // Get the mapping to use (preset or custom)
    const mapping = settings.useCustomMapping
      ? settings.customMapping
      : getPreset(settings.preset);

    // Apply bit wiring
    try {
      const outputData = applyWiring(imageData.data, width, height, mapping);

      // Update imageData in place (more efficient than creating new ImageData)
      imageData.data.set(outputData);
      ctx.putImageData(imageData, 0, 0);
    } catch (error) {
      console.error('CircuitBender rendering error:', error);
      // On error, show original image
      ctx.putImageData(imageData, 0, 0);
    }
  }
}
