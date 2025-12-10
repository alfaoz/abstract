import React from 'react';
import { ToolType } from '../types';
import { ToolTabs } from './ToolTabs';
import { QualityToggle } from './QualityToggle';
import { QualityLevel } from '../utils/canvas';
import { TOOL_DESCRIPTIONS } from '../constants';

interface SidebarProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
  hasImage: boolean;
  onExport: () => void;
  quality: QualityLevel;
  onQualityChange: (quality: QualityLevel) => void;
  children: React.ReactNode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTool,
  onToolChange,
  hasImage,
  onExport,
  quality,
  onQualityChange,
  children
}) => {
  return (
    <aside className="w-full md:w-[340px] bg-[var(--bg)] border-r-util flex flex-col z-20 flex-shrink-0 overflow-y-auto custom-scroll p-8">
      <div className="mb-8">
        <h1 className="text-4xl italic mb-2 leading-none tracking-tight">
          digital_abstraction
        </h1>
        <p className="text-xs text-[var(--text-dim)] italic mb-6">various tools.</p>
        <ToolTabs activeTool={activeTool} onToolChange={onToolChange} />
        <div className="mt-3">
          <QualityToggle value={quality} onChange={onQualityChange} />
        </div>
      </div>

      <div className="flex flex-col gap-10">
        {children}

        <div className="mt-4 pt-8 border-t border-[#111]">
          <div className="flex items-center text-xs text-[#666] mb-4">
            <span className="tag-tip"></span>
            <span className="italic">{TOOL_DESCRIPTIONS[activeTool]}</span>
          </div>
          <button
            onClick={onExport}
            disabled={!hasImage}
            className="w-full text-left text-xl italic hover:text-[#e5e5e5] text-[#666] disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
          >
            export_image &rarr;
          </button>
        </div>
      </div>

      <div className="mt-auto pt-12">
        <p className="text-[10px] text-[#333] italic">&copy; 2025 alfaoz.dev</p>
      </div>
    </aside>
  );
};
