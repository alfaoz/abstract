import React from 'react';
import { HalftoneSettings } from '../../types';
import { SliderControl } from '../SliderControl';

interface HalftoneControlsProps {
  settings: HalftoneSettings;
  onChange: (settings: HalftoneSettings) => void;
}

export const HalftoneControls: React.FC<HalftoneControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof HalftoneSettings>(key: K, value: HalftoneSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="grid_spacing"
        value={settings.spacing}
        suffix="px"
        min={4}
        max={40}
        onChange={(v) => updateSetting('spacing', v)}
      />
      <SliderControl
        label="dot_scale"
        value={settings.intensity}
        suffix="x"
        min={0.5}
        max={2.5}
        step={0.1}
        onChange={(v) => updateSetting('intensity', v)}
      />
      <SliderControl
        label="key_depth"
        value={Math.round(settings.blackLevel * 100)}
        suffix="%"
        min={0}
        max={100}
        onChange={(v) => updateSetting('blackLevel', v / 100)}
      />
    </>
  );
};
