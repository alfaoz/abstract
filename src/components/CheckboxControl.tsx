import React from 'react';

interface CheckboxControlProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const CheckboxControl: React.FC<CheckboxControlProps> = ({
  label,
  checked,
  onChange
}) => {
  return (
    <div className="group flex items-center justify-between mb-4 select-none">
      <h2 className="text-xl italic text-[#ccc]">{label}</h2>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="accent-[#e5e5e5]"
      />
    </div>
  );
};
