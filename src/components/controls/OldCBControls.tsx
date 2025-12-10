import React from 'react';
import { OldCBSettings } from '../../types';
import { SliderControl } from '../SliderControl';

interface OldCBControlsProps {
  settings: OldCBSettings;
  onChange: (settings: OldCBSettings) => void;
}

export const OldCBControls: React.FC<OldCBControlsProps> = ({ settings, onChange }) => {
  const updateSetting = <K extends keyof OldCBSettings>(key: K, value: OldCBSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <>
      <SliderControl
        label="intensity"
        value={settings.intensity}
        suffix="%"
        min={1}
        max={100}
        onChange={(v) => updateSetting('intensity', v)}
      />
      <SliderControl
        label="seed"
        value={settings.seed}
        min={1}
        max={9999}
        onChange={(v) => updateSetting('seed', v)}
      />
    </>
  );
};
