import React, { useRef } from 'react';
import { ImageDimensions } from '../types';

interface CanvasProps {
  image: HTMLImageElement | null;
  imgDims: ImageDimensions;
  onFileSelect: (file: File) => void;
  onClear: () => void;
  onLoadExample: () => void;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  maxHeight?: string;
}

export const Canvas: React.FC<CanvasProps> = ({
  image,
  imgDims,
  onFileSelect,
  onClear,
  onLoadExample,
  canvasRef,
  maxHeight = '90vh'
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (containerRef.current) {
      containerRef.current.style.borderColor = '#444';
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (containerRef.current) {
      containerRef.current.style.borderColor = '#1a1a1a';
    }
  };

  const openFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full max-w-4xl flex items-center justify-center border transition-colors bg-[#0a0a0a] overflow-hidden ${
        image ? 'border-[#1a1a1a]' : 'border-[#1a1a1a]'
      }`}
      style={{ maxHeight }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />

      {!image && (
        <div className="text-center w-full max-w-md">
          <p className="text-sm text-[#444] italic mb-4">
            Drag and drop file here
          </p>
          <button
            onClick={openFilePicker}
            className="px-4 py-2 border border-[#333] hover:border-[#666] text-[#666] hover:text-[#999] text-xs italic transition-colors"
          >
            [ browse files ]
          </button>
          <button
            onClick={onLoadExample}
            className="mt-3 block mx-auto text-[#444] hover:text-[#666] text-xs italic transition-colors"
          >
            load bluebird
          </button>
        </div>
      )}

      <canvas
        ref={canvasRef}
        className={`max-w-full max-h-full transition-opacity duration-500 ${
          image ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          imageRendering: 'pixelated',
          objectFit: 'contain'
        }}
      />

      {image && (
        <>
          <div className="absolute bottom-0 right-0 p-4">
            <p className="text-[11px] text-[#444] text-right italic">
              SRC: {imgDims.w}x{imgDims.h} px
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClear();
              if (fileInputRef.current) {
                fileInputRef.current.value = '';
              }
            }}
            className="absolute top-0 right-0 m-4 text-[#333] hover:text-[#666] text-xs italic"
          >
            [ clear ]
          </button>
        </>
      )}
    </div>
  );
};
