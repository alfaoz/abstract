import React from 'react';
import { CirclePackSettings } from '../../types';
import { SliderControl } from '../SliderControl';
import { CheckboxControl } from '../CheckboxControl';

interface CirclePackControlsProps {
  settings: CirclePackSettings;
  onChange: (settings: CirclePackSettings) => void;
}

export const CirclePackControls: React.FC<CirclePackControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof CirclePackSettings>(key: K, value: CirclePackSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="min_radius"
        value={settings.minRadius}
        suffix="px"
        min={1}
        max={10}
        onChange={(v) => updateSetting('minRadius', v)}
      />
      <SliderControl
        label="max_radius"
        value={settings.maxRadius}
        suffix="px"
        min={5}
        max={60}
        onChange={(v) => updateSetting('maxRadius', v)}
      />
      <SliderControl
        label="attempts"
        value={settings.attempts}
        min={500}
        max={10000}
        step={100}
        onChange={(v) => updateSetting('attempts', v)}
      />
      <SliderControl
        label="blob_threshold"
        value={settings.threshold}
        suffix="%"
        min={10}
        max={200}
        onChange={(v) => updateSetting('threshold', v)}
      />
      <CheckboxControl
        label="invert_colors"
        checked={settings.invert}
        onChange={(v) => updateSetting('invert', v)}
      />
    </>
  );
};
