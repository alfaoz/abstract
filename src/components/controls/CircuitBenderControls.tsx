import React, { useRef } from 'react';
import { CircuitBenderSettings } from '../../types';
import { CheckboxControl } from '../CheckboxControl';
import { getPreset, getPresetNames, type Mapping3x8 } from '../../engines/circuitbender';

interface CircuitBenderControlsProps {
  settings: CircuitBenderSettings;
  onChange: (settings: CircuitBenderSettings) => void;
}

export const CircuitBenderControls: React.FC<CircuitBenderControlsProps> = ({ settings, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateSetting = <K extends keyof CircuitBenderSettings>(
    key: K,
    value: CircuitBenderSettings[K]
  ) => {
    onChange({ ...settings, [key]: value });
  };

  const handlePresetChange = (presetName: 'default' | 'what' | 'what1') => {
    const presetMapping = getPreset(presetName);
    onChange({
      ...settings,
      preset: presetName,
      useCustomMapping: false,
      customMapping: presetMapping
    });
  };

  const handleSavePatchbay = () => {
    const mapping = settings.useCustomMapping ? settings.customMapping : getPreset(settings.preset);
    const data = JSON.stringify(mapping, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'patchbay.pbm';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLoadPatchbay = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const loadedMapping = JSON.parse(text) as Mapping3x8;

        // Validate structure (3 channels, 8 bits each)
        if (!Array.isArray(loadedMapping) || loadedMapping.length !== 3) {
          throw new Error('Invalid patchbay file structure');
        }
        for (const channel of loadedMapping) {
          if (!Array.isArray(channel) || channel.length !== 8) {
            throw new Error('Invalid patchbay file structure');
          }
        }

        onChange({
          ...settings,
          customMapping: loadedMapping,
          useCustomMapping: true
        });
      } catch (error) {
        alert('Failed to load patchbay file. Please check the file format.');
        console.error('Patchbay load error:', error);
      }
    };
    reader.readAsText(file);

    // Reset file input so same file can be loaded again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      {/* Preset selector */}
      <div>
        <label className="block text-sm text-[#e5e5e5] mb-1 italic">preset</label>
        <select
          value={settings.preset}
          onChange={(e) => handlePresetChange(e.target.value as 'default' | 'what' | 'what1')}
          className="w-full bg-[#111] border border-[#333] text-[#e5e5e5] px-3 py-2 text-sm italic cursor-pointer hover:border-[#555] transition-colors"
        >
          {getPresetNames().map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* Live update checkbox */}
      <CheckboxControl
        label="live update preview"
        checked={settings.liveUpdate}
        onChange={(checked) => updateSetting('liveUpdate', checked)}
      />

      {/* Patchbay toggle button */}
      <button
        onClick={() => updateSetting('patchbayOpen', !settings.patchbayOpen)}
        className="w-full px-3 py-2 bg-[#111] border border-[#333] text-[#e5e5e5] text-sm italic hover:border-[#555] transition-colors"
      >
        {settings.patchbayOpen ? '▼ close patchbay' : '▶ open patchbay'}
      </button>

      {/* Save/Load buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleSavePatchbay}
          className="flex-1 px-3 py-2 bg-[#111] border border-[#333] text-[#e5e5e5] text-xs italic hover:border-[#555] transition-colors"
        >
          save .pbm
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 px-3 py-2 bg-[#111] border border-[#333] text-[#e5e5e5] text-xs italic hover:border-[#555] transition-colors"
        >
          load .pbm
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pbm,.json"
          onChange={handleLoadPatchbay}
          className="hidden"
        />
      </div>

      {/* Legend */}
      <div className="text-xs text-[#666] italic border-t border-[#333] pt-3">
        <div className="mb-1">wires:</div>
        <div className="pl-2">
          <div>W1–W8 = R bits 0–7</div>
          <div>W9–W16 = G bits 0–7</div>
          <div>W17–W24 = B bits 0–7</div>
        </div>
        <div className="mt-2 mb-1">directions:</div>
        <div className="pl-2">
          <div>• = current pixel</div>
          <div>← → ↑ ↓ = neighbors</div>
        </div>
      </div>

    </div>
  );
};
