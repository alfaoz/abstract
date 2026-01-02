import React from 'react';

interface SliderControlProps {
  label: string;
  value: number;
  suffix?: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  label,
  value,
  suffix = '',
  min,
  max,
  step,
  onChange
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = step ? parseFloat(e.target.value) : parseInt(e.target.value);
    onChange(val);
  };

  return (
    <div className="group mb-4">
      <div className="flex justify-between items-baseline mb-3 select-none">
        <h2 className="text-xl italic text-[#ccc]">{label}</h2>
        <span className="text-xs text-[var(--text-dim)]">
          {value}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};
