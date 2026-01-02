import React from 'react';
import { BitmapperSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { ColorPicker } from '../ColorPicker';

interface BitmapperControlsProps {
  settings: BitmapperSettings;
  onChange: (settings: BitmapperSettings) => void;
}

export const BitmapperControls: React.FC<BitmapperControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof BitmapperSettings>(key: K, value: BitmapperSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="grid_density"
        value={settings.resolution}
        suffix="px"
        min={10}
        max={150}
        onChange={(v) => updateSetting('resolution', v)}
      />
      <p className="text-[12px] text-[var(--text-dim)] mb-4 leading-relaxed select-none -mt-6">
        Controls the size of the abstraction blocks.
      </p>

      <SliderControl
        label="sensitivity"
        value={settings.threshold}
        min={0}
        max={255}
        onChange={(v) => updateSetting('threshold', v)}
      />
      <p className="text-[12px] text-[var(--text-dim)] mb-4 leading-relaxed select-none -mt-6">
        Luminance cutoff point.
      </p>

      <ColorPicker
        selectedColor={settings.color}
        onChange={(c) => updateSetting('color', c)}
      />
    </>
  );
};
