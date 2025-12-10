import React from 'react';
import { ToolType } from '../types';

interface ToolTabsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

const tools: ToolType[] = [
  'bitmapper',
  'halftone',
  'glyph',
  'plotter',
  'diffusion',
  'pixelsort',
  'stippling',
  'chromatic',
  'spiral',
  'quadtree',
  'oldcb',
  'circuitbender',
  //'circlepack'
];

export const ToolTabs: React.FC<ToolTabsProps> = ({ activeTool, onToolChange }) => {
  return (
    <div className="border-b border-[#333] pb-3">
      <select
        value={activeTool}
        onChange={(e) => onToolChange(e.target.value as ToolType)}
        className="w-full bg-[#111] border border-[#333] text-[#e5e5e5] px-3 py-2 text-sm italic cursor-pointer hover:border-[#555] transition-colors"
      >
        {tools.map(tool => (
          <option key={tool} value={tool}>
            {tool}
          </option>
        ))}
      </select>
    </div>
  );
};
