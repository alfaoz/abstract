import React from 'react';
import { PixelSortSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { CheckboxControl } from '../CheckboxControl';

interface PixelSortControlsProps {
  settings: PixelSortSettings;
  onChange: (settings: PixelSortSettings) => void;
}

export const PixelSortControls: React.FC<PixelSortControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof PixelSortSettings>(key: K, value: PixelSortSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="threshold"
        value={settings.threshold}
        min={0}
        max={255}
        onChange={(v) => updateSetting('threshold', v)}
      />
      <div className="space-y-1">
        <label className="block text-xs text-[#666] italic">direction</label>
        <select
          value={settings.direction}
          onChange={(e) => updateSetting('direction', e.target.value as 'horizontal' | 'vertical')}
          className="w-full bg-[#111] border border-[#333] text-[#e5e5e5] px-2 py-1 text-sm"
        >
          <option value="horizontal">horizontal</option>
          <option value="vertical">vertical</option>
        </select>
      </div>
      <div className="space-y-1">
        <label className="block text-xs text-[#666] italic">sort_by</label>
        <select
          value={settings.sortBy}
          onChange={(e) => updateSetting('sortBy', e.target.value as 'brightness' | 'hue' | 'saturation')}
          className="w-full bg-[#111] border border-[#333] text-[#e5e5e5] px-2 py-1 text-sm"
        >
          <option value="brightness">brightness</option>
          <option value="hue">hue</option>
          <option value="saturation">saturation</option>
        </select>
      </div>
      <CheckboxControl
        label="reverse_sort"
        checked={settings.reverse}
        onChange={(v) => updateSetting('reverse', v)}
      />
    </>
  );
};
