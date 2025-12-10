import React from 'react';
import { QuadtreeSettings } from '../../types';
import { SliderControl } from '../SliderControl';

interface QuadtreeControlsProps {
  settings: QuadtreeSettings;
  onChange: (settings: QuadtreeSettings) => void;
}

export const QuadtreeControls: React.FC<QuadtreeControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof QuadtreeSettings>(key: K, value: QuadtreeSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="max_depth"
        value={settings.maxDepth}
        min={2}
        max={10}
        onChange={(v) => updateSetting('maxDepth', v)}
      />
      <SliderControl
        label="threshold"
        value={settings.threshold}
        min={5}
        max={80}
        onChange={(v) => updateSetting('threshold', v)}
      />
      <SliderControl
        label="stroke_width"
        value={settings.strokeWidth}
        suffix="px"
        min={0}
        max={3}
        step={0.5}
        onChange={(v) => updateSetting('strokeWidth', v)}
      />
      <div className="space-y-1">
        <label className="block text-xs text-[#666] italic">fill_mode</label>
        <select
          value={settings.fillMode}
          onChange={(e) => updateSetting('fillMode', e.target.value as 'average' | 'center' | 'none')}
          className="w-full bg-[#111] border border-[#333] text-[#e5e5e5] px-2 py-1 text-sm"
        >
          <option value="average">average color</option>
          <option value="center">center color</option>
          <option value="none">outline only</option>
        </select>
      </div>
    </>
  );
};
