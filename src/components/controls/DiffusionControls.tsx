import React from 'react';
import { DiffusionSettings } from '../../types';
import { SliderControl } from '../SliderControl';

interface DiffusionControlsProps {
  settings: DiffusionSettings;
  onChange: (settings: DiffusionSettings) => void;
}

export const DiffusionControls: React.FC<DiffusionControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof DiffusionSettings>(key: K, value: DiffusionSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  const patterns: DiffusionSettings['pattern'][] = ['floyd', 'atkinson', 'lite'];

  return (
    <>
      <SliderControl
        label="threshold"
        value={settings.threshold}
        min={0}
        max={255}
        onChange={(v) => updateSetting('threshold', v)}
      />
      <SliderControl
        label="error_bleed"
        value={settings.errorBleed}
        suffix="x"
        min={0}
        max={3}
        step={0.1}
        onChange={(v) => updateSetting('errorBleed', v)}
      />

      <div className="group">
        <div className="flex justify-between items-baseline mb-3">
          <h2 className="text-xl italic text-[#ccc]">matrix</h2>
          <span className="text-xs text-[var(--text-dim)] uppercase">{settings.pattern}</span>
        </div>
        <div className="flex gap-2">
          {patterns.map(p => (
            <button
              key={p}
              onClick={() => updateSetting('pattern', p)}
              className={`flex-1 py-2 text-xs border transition-colors ${
                settings.pattern === p
                  ? 'border-[#e5e5e5] text-[#e5e5e5]'
                  : 'border-[#333] text-[#666] hover:border-[#666]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};
