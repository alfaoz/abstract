import React from 'react';
import { PlotterSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { CheckboxControl } from '../CheckboxControl';

interface PlotterControlsProps {
  settings: PlotterSettings;
  onChange: (settings: PlotterSettings) => void;
}

export const PlotterControls: React.FC<PlotterControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof PlotterSettings>(key: K, value: PlotterSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="line_spacing"
        value={settings.spacing}
        suffix="px"
        min={4}
        max={50}
        onChange={(v) => updateSetting('spacing', v)}
      />
      <SliderControl
        label="amplitude"
        value={settings.amplitude}
        min={0}
        max={100}
        onChange={(v) => updateSetting('amplitude', v)}
      />
      <SliderControl
        label="line_width"
        value={settings.thickness}
        suffix="px"
        min={0.5}
        max={5}
        step={0.5}
        onChange={(v) => updateSetting('thickness', v)}
      />
      <CheckboxControl
        label="invert_colors"
        checked={settings.invert}
        onChange={(v) => updateSetting('invert', v)}
      />
    </>
  );
};
