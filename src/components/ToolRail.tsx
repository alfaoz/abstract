import React from 'react';
import { ToolType } from '../types';

interface ToolRailProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

const tools: { id: ToolType; label: string }[] = [
  { id: 'bitmapper', label: 'bitmapper' },
  { id: 'halftone', label: 'halftone' },
  { id: 'glyph', label: 'glyph' },
  { id: 'plotter', label: 'plotter' },
  { id: 'diffusion', label: 'diffusion' },
  { id: 'pixelsort', label: 'pixel sort' },
  { id: 'stippling', label: 'stippling' },
  { id: 'chromatic', label: 'chromatic' },
  { id: 'spiral', label: 'spiral' },
  { id: 'quadtree', label: 'quadtree' },
  { id: 'oldcb', label: 'old cb' },
  { id: 'circuitbender', label: 'circuit bender' },
];

export const ToolRail: React.FC<ToolRailProps> = ({ activeTool, onToolChange }) => {
  return (
    <aside className="w-48 border-r border-[#333] bg-[#0a0a0a] flex flex-col flex-shrink-0 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-xs text-[#666] uppercase tracking-wider mb-4 font-sans">Tools</h2>
        <nav className="flex flex-col gap-1">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onToolChange(tool.id)}
              className={`text-left px-2 py-1.5 text-sm italic transition-colors rounded-sm ${
                activeTool === tool.id
                  ? 'bg-[#1a1a1a] text-[#e5e5e5] border-l-2 border-[#e5e5e5]'
                  : 'text-[#888] hover:text-[#ccc] border-l-2 border-transparent hover:bg-[#111]'
              }`}
            >
              {tool.label}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto p-4 border-t border-[#333]">
         <a href="https://alfaoz.dev" target="_blank" rel="noreferrer" className="text-[10px] text-[#444] hover:text-[#666] transition-colors italic">
           &larr; alfaoz.dev
         </a>
      </div>
    </aside>
  );
};
