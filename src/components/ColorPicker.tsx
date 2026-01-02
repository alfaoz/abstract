import React from 'react';
import { COLOR_PALETTE } from '../constants';

interface ColorPickerProps {
  selectedColor: string;
  onChange: (color: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ selectedColor, onChange }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-baseline mb-4 select-none">
        <h2 className="text-xl italic text-[#ccc]">ink</h2>
        <span className="text-xs text-[var(--text-dim)] uppercase">{selectedColor}</span>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {COLOR_PALETTE.map(color => (
          <div
            key={color}
            onClick={() => onChange(color)}
            className="w-full aspect-square cursor-crosshair border transition-all duration-300"
            style={{
              backgroundColor: color,
              borderColor: selectedColor === color ? '#e5e5e5' : '#222'
            }}
          />
        ))}
      </div>
      <div className="mt-2 relative">
        <button className="text-[11px] text-[var(--text-dim)] hover:text-[#e5e5e5] underline decoration-[#333] underline-offset-4 italic">
          custom_hex
        </button>
        <input
          type="color"
          className="absolute left-0 top-0 w-16 opacity-0 cursor-crosshair"
          value={selectedColor}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
};
