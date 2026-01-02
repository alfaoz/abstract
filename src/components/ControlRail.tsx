import React from 'react';
import { QualityLevel } from '../utils/canvas';
import { QualityToggle } from './QualityToggle';
import { TOOL_DESCRIPTIONS } from '../constants';

interface ControlRailProps {
  children: React.ReactNode;
  activeTool: string;
  quality: QualityLevel;
  onQualityChange: (q: QualityLevel) => void;
}

export const ControlRail: React.FC<ControlRailProps> = ({ 
  children, 
  activeTool,
  quality,
  onQualityChange 
}) => {
  return (
    <aside className="w-80 border-l border-[#333] bg-[#0a0a0a] flex flex-col flex-shrink-0 overflow-hidden">
      <div className="p-4 border-b border-[#333] flex flex-col gap-2 bg-[#0a0a0a]">
        <div className="flex items-center justify-between">
          <h2 className="text-sm text-[#e5e5e5] italic font-medium capitalize">
            {activeTool.replace(/([A-Z])/g, ' $1').trim()}
          </h2>
          <QualityToggle value={quality} onChange={onQualityChange} />
        </div>
        <p className="text-[11px] text-[#666] italic leading-tight">
          {TOOL_DESCRIPTIONS[activeTool] || 'Configure tool parameters.'}
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 custom-scroll">
        <div className="flex flex-col gap-6">
          {children}
        </div>
      </div>
    </aside>
  );
};
