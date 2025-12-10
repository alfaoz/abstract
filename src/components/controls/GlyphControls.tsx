import React from 'react';
import { GlyphSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { CheckboxControl } from '../CheckboxControl';
import { GLYPH_PRESETS } from '../../constants';

interface GlyphControlsProps {
  settings: GlyphSettings;
  onChange: (settings: GlyphSettings) => void;
}

export const GlyphControls: React.FC<GlyphControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof GlyphSettings>(key: K, value: GlyphSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="font_size"
        value={settings.resolution}
        suffix="px"
        min={6}
        max={48}
        onChange={(v) => updateSetting('resolution', v)}
      />
      <SliderControl
        label="contrast"
        value={settings.contrast}
        min={-100}
        max={100}
        onChange={(v) => updateSetting('contrast', v)}
      />

      <div className="group">
        <div className="flex justify-between items-baseline mb-3">
          <h2 className="text-xl italic text-[#ccc]">charset</h2>
        </div>
        <input
          type="text"
          className="w-full bg-[#0a0a0a] border border-[#333] p-2 text-xs text-[#e5e5e5] font-mono focus:outline-none focus:border-[#666]"
          value={settings.chars}
          onChange={(e) => updateSetting('chars', e.target.value)}
        />
        <select
          className="w-full bg-[#0a0a0a] border border-[#333] border-t-0 p-2 text-xs text-[#e5e5e5] font-mono focus:outline-none focus:border-[#666] cursor-pointer"
          value={settings.chars}
          onChange={(e) => updateSetting('chars', e.target.value)}
        >
          <option value={settings.chars} disabled>presets</option>
          {GLYPH_PRESETS.map(preset => (
            <option key={preset.name} value={preset.chars}>
              {preset.name} — {preset.chars}
            </option>
          ))}
        </select>
      </div>

      <CheckboxControl
        label="invert_colors"
        checked={settings.invert}
        onChange={(v) => updateSetting('invert', v)}
      />
    </>
  );
};
