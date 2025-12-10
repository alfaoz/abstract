import React from 'react';
import { SpiralSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { CheckboxControl } from '../CheckboxControl';

interface SpiralControlsProps {
  settings: SpiralSettings;
  onChange: (settings: SpiralSettings) => void;
}

export const SpiralControls: React.FC<SpiralControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof SpiralSettings>(key: K, value: SpiralSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="spacing"
        value={settings.spacing}
        suffix="px"
        min={2}
        max={20}
        onChange={(v) => updateSetting('spacing', v)}
      />
      <SliderControl
        label="thickness"
        value={settings.thickness}
        suffix="px"
        min={0.5}
        max={5}
        step={0.5}
        onChange={(v) => updateSetting('thickness', v)}
      />
      <SliderControl
        label="tightness"
        value={settings.tightness}
        min={0.5}
        max={3}
        step={0.1}
        onChange={(v) => updateSetting('tightness', v)}
      />
      <CheckboxControl
        label="invert_colors"
        checked={settings.invert}
        onChange={(v) => updateSetting('invert', v)}
      />
    </>
  );
};
