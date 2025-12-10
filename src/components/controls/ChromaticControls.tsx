import React from 'react';
import { ChromaticSettings } from '../../types';
import { SliderControl } from '../SliderControl';

interface ChromaticControlsProps {
  settings: ChromaticSettings;
  onChange: (settings: ChromaticSettings) => void;
}

export const ChromaticControls: React.FC<ChromaticControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof ChromaticSettings>(key: K, value: ChromaticSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="offset_x"
        value={settings.offsetX}
        suffix="px"
        min={0}
        max={30}
        onChange={(v) => updateSetting('offsetX', v)}
      />
      <SliderControl
        label="offset_y"
        value={settings.offsetY}
        suffix="px"
        min={0}
        max={30}
        onChange={(v) => updateSetting('offsetY', v)}
      />
      <SliderControl
        label="blur"
        value={settings.blurAmount}
        min={0}
        max={5}
        step={0.5}
        onChange={(v) => updateSetting('blurAmount', v)}
      />
    </>
  );
};
