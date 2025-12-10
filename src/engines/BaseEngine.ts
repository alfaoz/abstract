import { RenderSettings } from '../types';
import { calculateScaledDimensions, setupCanvas, createOffscreenCanvas, QualityLevel } from '../utils/canvas';

export abstract class BaseEngine<T extends RenderSettings> {
  protected setupStandardCanvas(
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
    quality: QualityLevel = 'standard'
  ): {
    ctx: CanvasRenderingContext2D;
    width: number;
    height: number;
    imageData: ImageData;
    data: Uint8ClampedArray;
  } {
    const { width, height } = calculateScaledDimensions(image, quality);
    const ctx = setupCanvas(canvas, width, height);
    const { imageData } = createOffscreenCanvas(image, width, height);

    return {
      ctx,
      width,
      height,
      imageData,
      data: imageData.data
    };
  }

  abstract render(canvas: HTMLCanvasElement, image: HTMLImageElement, settings: T, quality?: QualityLevel): void;
}
