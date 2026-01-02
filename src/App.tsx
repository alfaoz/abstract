import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ToolType,
  BitmapperSettings,
  HalftoneSettings,
  GlyphSettings,
  PlotterSettings,
  DiffusionSettings,
  PixelSortSettings,
  StipplingSettings,
  ChromaticSettings,
  SpiralSettings,
  QuadtreeSettings,
  OldCBSettings,
  CircuitBenderSettings,
  CirclePackSettings,
  ImageDimensions
} from './types';
import { engines } from './engines';
import { Header } from './components/Header';
import { ToolRail } from './components/ToolRail';
import { ControlRail } from './components/ControlRail';
import { Canvas } from './components/Canvas';
import { ExportModal } from './components/ExportModal';
import {
  BitmapperControls,
  HalftoneControls,
  GlyphControls,
  PlotterControls,
  DiffusionControls,
  PixelSortControls,
  StipplingControls,
  ChromaticControls,
  SpiralControls,
  QuadtreeControls,
  OldCBControls,
  CircuitBenderControls,
  CirclePackControls
} from './components/controls';
import { PatchbayMatrix } from './components/controls/PatchbayMatrix';
import { getPreset, type Mapping3x8 } from './engines/circuitbender';
import { QualityLevel } from './utils/canvas';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { TOOL_DESCRIPTIONS } from './constants';

export const App: React.FC = () => {
  // Helper to validate tool from URL
  const getToolFromUrl = (): ToolType => {
    const path = window.location.pathname.slice(1);
    if (Object.keys(TOOL_DESCRIPTIONS).includes(path)) {
      return path as ToolType;
    }
    return 'bitmapper';
  };

  const [activeTool, setActiveTool] = useState<ToolType>(getToolFromUrl());
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imgDims, setImgDims] = useState<ImageDimensions>({ w: 0, h: 0 });
  const [showExportModal, setShowExportModal] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const [renderTime, setRenderTime] = useState<number | null>(null);
  const [quality, setQuality] = useState<QualityLevel>('standard');

  const [bmSettings, setBmSettings] = useState<BitmapperSettings>({
    resolution: 60,
    threshold: 120,
    color: '#2563EB'
  });

  const [htSettings, setHtSettings] = useState<HalftoneSettings>({
    spacing: 12,
    intensity: 1.1,
    blackLevel: 0.8
  });

  const [glSettings, setGlSettings] = useState<GlyphSettings>({
    resolution: 12,
    contrast: 0,
    chars: ' .:-=+*#%@',
    invert: false
  });

  const [plSettings, setPlSettings] = useState<PlotterSettings>({
    spacing: 8,
    amplitude: 10,
    invert: false,
    thickness: 1
  });

  const [dfSettings, setDfSettings] = useState<DiffusionSettings>({
    threshold: 128,
    errorBleed: 1.0,
    pattern: 'floyd'
  });

  const [psSettings, setPsSettings] = useState<PixelSortSettings>({
    threshold: 100,
    direction: 'horizontal',
    sortBy: 'brightness',
    reverse: false
  });

  const [stSettings, setStSettings] = useState<StipplingSettings>({
    density: 3,
    minSize: 1,
    maxSize: 4,
    invert: false
  });

  const [chSettings, setChSettings] = useState<ChromaticSettings>({
    offsetX: 8,
    offsetY: 2,
    blurAmount: 0
  });

  const [spSettings, setSpSettings] = useState<SpiralSettings>({
    spacing: 8,
    thickness: 1,
    tightness: 1,
    invert: false
  });

  const [qtSettings, setQtSettings] = useState<QuadtreeSettings>({
    maxDepth: 6,
    threshold: 25,
    strokeWidth: 0.5,
    fillMode: 'average'
  });

  const [oldcbSettings, setOldcbSettings] = useState<OldCBSettings>({
    intensity: 30,
    seed: 42
  });

  const [circuitbenderSettings, setCircuitbenderSettings] = useState<CircuitBenderSettings>({
    preset: 'default',
    liveUpdate: true,
    useCustomMapping: false,
    customMapping: getPreset('default'),
    patchbayOpen: false
  });

  const [cpSettings, setCpSettings] = useState<CirclePackSettings>({
    minRadius: 2,
    maxRadius: 30,
    attempts: 3000,
    threshold: 80,
    invert: false
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Sync state with URL on popstate (back/forward)
  useEffect(() => {
    const handlePopState = () => {
      setActiveTool(getToolFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync URL with state change
  const handleToolChange = (tool: ToolType) => {
    setActiveTool(tool);
    window.history.pushState(null, '', `/${tool}`);
  };

  useEffect(() => {
    if (typeof (window as any).lucide !== 'undefined') {
      (window as any).lucide.createIcons();
    }
    // Ensure URL is correct on load (e.g. if root / was loaded)
    const currentTool = getToolFromUrl();
    if (window.location.pathname === '/' || window.location.pathname === '') {
       window.history.replaceState(null, '', `/${currentTool}`);
    }
  }, []);

  const renderImage = useCallback(() => {
    if (!image || !canvasRef.current) return;

    setIsRendering(true);
    const startTime = performance.now();

    setTimeout(() => {
      const settingsMap = {
        bitmapper: bmSettings,
        halftone: htSettings,
        glyph: glSettings,
        plotter: plSettings,
        diffusion: dfSettings,
        pixelsort: psSettings,
        stippling: stSettings,
        chromatic: chSettings,
        spiral: spSettings,
        quadtree: qtSettings,
        oldcb: oldcbSettings,
        circuitbender: circuitbenderSettings,
        circlepack: cpSettings
      };

      engines[activeTool].render(
        canvasRef.current!,
        image,
        settingsMap[activeTool] as any,
        quality
      );

      const endTime = performance.now();
      setRenderTime(endTime - startTime);
      setIsRendering(false);
    }, 0);
  }, [image, activeTool, bmSettings, htSettings, glSettings, plSettings, dfSettings, psSettings, stSettings, chSettings, spSettings, qtSettings, oldcbSettings, circuitbenderSettings, cpSettings, quality]);

  useEffect(() => {
    renderImage();
  }, [renderImage]);

  const handleFileSelect = (file: File) => {
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setImage(img);
        setImgDims({ w: img.width, h: img.height });
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };


  const handleClear = () => {
    setImage(null);
  };

  const handleLoadExample = () => {
    const img = new Image();
    img.onload = () => {
      setImage(img);
      setImgDims({ w: img.width, h: img.height });
    };
    img.onerror = () => {
      console.error('Failed to load example image');
    };
    img.src = '/testbird.png';
  };

  const handleExport = () => {
    setShowExportModal(true);
  };

  const resetSettings = () => {
    switch (activeTool) {
      case 'bitmapper':
        setBmSettings({ resolution: 60, threshold: 120, color: '#2563EB' });
        break;
      case 'halftone':
        setHtSettings({ spacing: 12, intensity: 1.1, blackLevel: 0.8 });
        break;
      case 'glyph':
        setGlSettings({ resolution: 12, contrast: 0, chars: ' .:-=+*#%@', invert: false });
        break;
      case 'plotter':
        setPlSettings({ spacing: 8, amplitude: 10, invert: false, thickness: 1 });
        break;
      case 'diffusion':
        setDfSettings({ threshold: 128, errorBleed: 1.0, pattern: 'floyd' });
        break;
      case 'pixelsort':
        setPsSettings({ threshold: 100, direction: 'horizontal', sortBy: 'brightness', reverse: false });
        break;
      case 'stippling':
        setStSettings({ density: 3, minSize: 1, maxSize: 4, invert: false });
        break;
      case 'chromatic':
        setChSettings({ offsetX: 8, offsetY: 2, blurAmount: 0 });
        break;
      case 'spiral':
        setSpSettings({ spacing: 8, thickness: 1, tightness: 1, invert: false });
        break;
      case 'quadtree':
        setQtSettings({ maxDepth: 6, threshold: 25, strokeWidth: 0.5, fillMode: 'average' });
        break;
      case 'oldcb':
        setOldcbSettings({ intensity: 30, seed: 42 });
        break;
      case 'circuitbender':
        setCircuitbenderSettings({
          preset: 'default',
          liveUpdate: true,
          useCustomMapping: false,
          customMapping: getPreset('default'),
          patchbayOpen: false
        });
        break;
      case 'circlepack':
        setCpSettings({ minRadius: 2, maxRadius: 30, attempts: 3000, threshold: 80, invert: false });
        break;
    }
  };

  useKeyboardShortcuts({
    onExport: handleExport,
    onReset: resetSettings,
    onToolChange: handleToolChange,
    onReRender: renderImage
  });

  const renderControls = () => {
    switch (activeTool) {
      case 'bitmapper':
        return <BitmapperControls settings={bmSettings} onChange={setBmSettings} />;
      case 'halftone':
        return <HalftoneControls settings={htSettings} onChange={setHtSettings} />;
      case 'glyph':
        return <GlyphControls settings={glSettings} onChange={setGlSettings} />;
      case 'plotter':
        return <PlotterControls settings={plSettings} onChange={setPlSettings} />;
      case 'diffusion':
        return <DiffusionControls settings={dfSettings} onChange={setDfSettings} />;
      case 'pixelsort':
        return <PixelSortControls settings={psSettings} onChange={setPsSettings} />;
      case 'stippling':
        return <StipplingControls settings={stSettings} onChange={setStSettings} />;
      case 'chromatic':
        return <ChromaticControls settings={chSettings} onChange={setChSettings} />;
      case 'spiral':
        return <SpiralControls settings={spSettings} onChange={setSpSettings} />;
      case 'quadtree':
        return <QuadtreeControls settings={qtSettings} onChange={setQtSettings} />;
      case 'oldcb':
        return <OldCBControls settings={oldcbSettings} onChange={setOldcbSettings} />;
      case 'circuitbender':
        return <CircuitBenderControls settings={circuitbenderSettings} onChange={setCircuitbenderSettings} />;
      case 'circlepack':
        return <CirclePackControls settings={cpSettings} onChange={setCpSettings} />;
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#0a0a0a]">
      <Header onExport={handleExport} hasImage={!!image} />

      <div className="flex flex-1 overflow-hidden">
        <ToolRail activeTool={activeTool} onToolChange={handleToolChange} />

        <main className="flex-1 relative flex flex-col items-center justify-center overflow-hidden p-8 bg-[#0a0a0a]">
          <Canvas
            image={image}
            imgDims={imgDims}
            onFileSelect={handleFileSelect}
            onClear={handleClear}
            onLoadExample={handleLoadExample}
            canvasRef={canvasRef}
            maxHeight={activeTool === 'circuitbender' && circuitbenderSettings.patchbayOpen ? '40vh' : '90vh'}
          />

          {/* Patchbay Matrix - shown below canvas when open */}
          {activeTool === 'circuitbender' && circuitbenderSettings.patchbayOpen && circuitbenderSettings.customMapping && (
            <div className="w-full mt-4 max-h-[45vh] overflow-y-auto border-t border-[#333] pt-4 bg-[#0a0a0a]">
              <PatchbayMatrix
                mapping={circuitbenderSettings.useCustomMapping
                  ? circuitbenderSettings.customMapping
                  : getPreset(circuitbenderSettings.preset)}
                onChange={(newMapping: Mapping3x8) => {
                  setCircuitbenderSettings({
                    ...circuitbenderSettings,
                    customMapping: newMapping,
                    useCustomMapping: true
                  });
                }}
              />
            </div>
          )}

          {isRendering && (
            <div className="absolute top-4 right-4 px-4 py-2 bg-[#0a0a0a] border border-[#333] text-[#e5e5e5] text-xs italic z-10">
              rendering...
            </div>
          )}

          {renderTime !== null && !isRendering && (
            <div className="absolute top-4 right-4 px-4 py-2 bg-[#0a0a0a] border border-[#333] text-[#666] text-xs italic z-10">
              {renderTime.toFixed(0)}ms
            </div>
          )}
        </main>

        <ControlRail 
          activeTool={activeTool}
          quality={quality}
          onQualityChange={setQuality}
        >
          {renderControls()}
        </ControlRail>
      </div>

      {showExportModal && (
        <ExportModal
          canvasRef={canvasRef}
          toolName={activeTool}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
};