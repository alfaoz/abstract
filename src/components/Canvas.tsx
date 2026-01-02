import React, { useRef, useState, useEffect } from 'react';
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
  
  // Transform state
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Reset transform when image changes
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [image]);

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

  // Zoom handling using native event listener for non-passive support
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onWheel = (e: WheelEvent) => {
      if (!image) return;
      e.preventDefault();

      // Check if it's a pinch-zoom (ctrl key or specific gesture)
      // Standardize delta
      const delta = -Math.sign(e.deltaY);
      
      // We need to access the current scale state. 
      // Since this effect runs on mount, 'scale' would be stale if we don't include it in dependencies.
      // However, resetting the listener on every scale change is expensive/flickery.
      // Better to use a ref for current scale or functional state update if we were inside React event.
      // But we are outside.
      
      setScale(prevScale => {
        // Multiplicative zoom for uniform feel
        const factor = delta > 0 ? 1.1 : 0.9;
        const newScale = Math.max(0.1, Math.min(10, prevScale * factor));
        return newScale;
      });
    };

    container.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', onWheel);
    };
  }, [image]); // Re-bind if image availability changes, but internal scale state is handled via functional update.

  // Pan handling
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!image) return;
    // Only allow left click drag
    if (e.button !== 0) return;
    
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    
    // Change cursor
    if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !image) return;
    
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (containerRef.current) containerRef.current.style.cursor = 'crosshair'; // Default cursor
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
      className={`relative w-full h-full flex items-center justify-center border transition-colors bg-checkered overflow-hidden ${
        image ? 'border-[#1a1a1a]' : 'border-[#1a1a1a]'
      }`}
      style={{ maxHeight }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />

      {!image && (
        <div className="text-center w-full max-w-md pointer-events-none"> 
          {/* pointer-events-none allows clicks to pass through if we had the container clickable, 
              but here we have buttons. Actually we need pointer-events-auto for buttons. */}
          <div className="pointer-events-auto">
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
        </div>
      )}

      <canvas
        ref={canvasRef}
        className={`max-w-none transition-opacity duration-75 ${
          image ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          imageRendering: 'pixelated',
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          cursor: isDragging ? 'grabbing' : image ? 'grab' : 'default',
          transformOrigin: 'center'
        }}
      />

      {image && (
        <>
          <div className="absolute bottom-0 right-0 p-4 pointer-events-none flex flex-col items-end gap-1">
             <div className="bg-[#0a0a0a] border border-[#333] px-2 py-1 text-[10px] text-[#666] italic">
               {(scale * 100).toFixed(0)}%
            </div>
            <p className="text-[11px] text-[#444] text-right italic">
              SRC: {imgDims.w}x{imgDims.h} px
            </p>
          </div>
          <div className="absolute top-0 right-0 m-4 flex gap-2">
             <button
              onClick={(e) => {
                e.stopPropagation();
                setScale(1);
                setPosition({ x: 0, y: 0 });
              }}
              className="text-[#333] hover:text-[#666] text-xs italic bg-[#0a0a0a] px-2 py-1 border border-transparent hover:border-[#333]"
              title="Reset View"
            >
              [ reset view ]
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClear();
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
              className="text-[#333] hover:text-[#666] text-xs italic bg-[#0a0a0a] px-2 py-1 border border-transparent hover:border-[#333]"
            >
              [ clear ]
            </button>
          </div>
        </>
      )}
    </div>
  );
};