import React from 'react';

interface HeaderProps {
  onExport: () => void;
  hasImage: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onExport, hasImage }) => {
  return (
    <header className="h-12 border-b border-[#333] flex items-center justify-between px-4 bg-[#0a0a0a] flex-shrink-0 z-30">
      <div className="flex items-center gap-4">
        <h1 className="text-xl italic tracking-tight text-[#e5e5e5]">
          digital_abstraction
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button
          onClick={onExport}
          disabled={!hasImage}
          className="text-sm italic text-[#e5e5e5] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          [ export ]
        </button>
      </div>
    </header>
  );
};
