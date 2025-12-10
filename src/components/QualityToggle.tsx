import React from 'react';

type QualityLevel = 'standard' | 'high' | 'original';

interface QualityToggleProps {
  value: QualityLevel;
  onChange: (value: QualityLevel) => void;
}

export const QualityToggle: React.FC<QualityToggleProps> = ({ value, onChange }) => {
  const options: QualityLevel[] = ['standard', 'high', 'original'];

  const labels: Record<QualityLevel, string> = {
    standard: '1.2k',
    high: '2.4k',
    original: 'orig'
  };

  const cycleQuality = () => {
    const currentIndex = options.indexOf(value);
    const nextIndex = (currentIndex + 1) % options.length;
    onChange(options[nextIndex]);
  };

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-[#e5e5e5] italic">quality</label>
      <button
        onClick={cycleQuality}
        className="px-3 py-1 bg-[#111] border border-[#333] text-[#e5e5e5] text-xs italic hover:border-[#555] transition-colors min-w-[50px]"
        title="Click to cycle: Standard (1200px) → High (2400px) → Original"
      >
        {labels[value]}
      </button>
    </div>
  );
};
