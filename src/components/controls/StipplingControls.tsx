import React from 'react';
import { StipplingSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { CheckboxControl } from '../CheckboxControl';

interface StipplingControlsProps {
  settings: StipplingSettings;
  onChange: (settings: StipplingSettings) => void;
}

export const StipplingControls: React.FC<StipplingControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof StipplingSettings>(key: K, value: StipplingSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="density"
        value={settings.density}
        suffix="%"
        min={0.5}
        max={10}
        step={0.5}
        onChange={(v) => updateSetting('density', v)}
      />
      <SliderControl
        label="min_size"
        value={settings.minSize}
        suffix="px"
        min={0.5}
        max={5}
        step={0.5}
        onChange={(v) => updateSetting('minSize', v)}
      />
      <SliderControl
        label="max_size"
        value={settings.maxSize}
        suffix="px"
        min={1}
        max={10}
        step={0.5}
        onChange={(v) => updateSetting('maxSize', v)}
      />
      <CheckboxControl
        label="invert_colors"
        checked={settings.invert}
        onChange={(v) => updateSetting('invert', v)}
      />
    </>
  );
};
