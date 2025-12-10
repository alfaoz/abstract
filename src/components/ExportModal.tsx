import React, { useState } from 'react';

interface ExportModalProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  toolName: string;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ canvasRef, toolName, onClose }) => {
  const [filename, setFilename] = useState(`${toolName}_${Date.now()}`);

  const handleExport = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL('image/png');

    const link = document.createElement('a');
    link.download = `${filename}.png`;
    link.href = dataUrl;
    link.click();

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
      <div className="relative bg-[#0a0a0a] border border-[#333] p-8 max-w-lg w-full mx-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#666] hover:text-[#e5e5e5] text-xl"
        >
          ✕
        </button>

        <h2 className="text-3xl italic mb-6">export_options</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-xl italic text-[#ccc] mb-3">filename</label>
            <input
              type="text"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-[#333] p-3 text-sm text-[#e5e5e5] focus:outline-none focus:border-[#666]"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 border border-[#333] hover:border-[#666] text-[#666] hover:text-[#e5e5e5] transition-colors italic"
            >
              cancel
            </button>
            <button
              onClick={handleExport}
              className="flex-1 py-3 border border-[#e5e5e5] text-[#e5e5e5] hover:bg-[#e5e5e5] hover:text-[#0a0a0a] transition-colors italic"
            >
              export &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
