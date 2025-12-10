import React from 'react';
import type { Mapping3x8, WireSource, Direction } from '../../engines/circuitbender';
import { mapping3x8ToRows, rowsToMapping3x8 } from '../../engines/circuitbender';

interface PatchbayMatrixProps {
  mapping: Mapping3x8;
  onChange: (mapping: Mapping3x8) => void;
}

const SOURCE_NAMES: WireSource[] = [
  'CONST0', 'CONST1',
  ...Array.from({ length: 24 }, (_, i) => `W${i + 1}` as WireSource)
];

const DIRECTIONS: Direction[] = ['•', '←', '→', '↑', '↓'];

export const PatchbayMatrix: React.FC<PatchbayMatrixProps> = ({ mapping, onChange }) => {
  const rows = mapping3x8ToRows(mapping);

  const handleWireChange = (rowIdx: number, wire: WireSource) => {
    const newRows = [...rows];
    newRows[rowIdx] = { ...newRows[rowIdx], wire };
    onChange(rowsToMapping3x8(newRows));
  };

  const handleDirChange = (rowIdx: number, dir: Direction) => {
    const newRows = [...rows];
    newRows[rowIdx] = { ...newRows[rowIdx], dir };
    onChange(rowsToMapping3x8(newRows));
  };

  const getRowLabel = (rowIdx: number): string => {
    const ch = Math.floor(rowIdx / 8);
    const bit = rowIdx % 8;
    const chName = ['R', 'G', 'B'][ch];
    return `${chName}${bit}`;
  };

  return (
    <div className="border border-[#333] bg-[#0a0a0a] p-3 w-full overflow-x-auto">
      <div className="text-[10px] text-[#666] mb-2 italic">
        Patchbay Matrix – Click boxes to route wires
      </div>

      <div className="grid gap-[1px] text-[8px] w-full" style={{
        gridTemplateColumns: `35px ${SOURCE_NAMES.map(() => '1fr').join(' ')} 35px`,
        minWidth: '900px'
      }}>
        {/* Header row */}
        <div className="text-[#666] text-center py-1 text-[8px]">Out</div>
        {SOURCE_NAMES.map((src) => (
          <div
            key={src}
            className="text-[#666] text-center py-1 px-[1px]"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
              fontSize: '7px',
              lineHeight: '1.1',
            }}
          >
            {src}
          </div>
        ))}
        <div className="text-[#666] text-center py-1 text-[8px]">Dir</div>

        {/* Data rows */}
        {rows.map((row, rowIdx) => (
          <React.Fragment key={rowIdx}>
            {/* Row label */}
            <div className="text-[#888] text-right pr-2 py-[2px] border-r border-[#333] text-[8px]">
              {getRowLabel(rowIdx)}
            </div>

            {/* Wire selection boxes */}
            {SOURCE_NAMES.map((src) => {
              const isActive = row.wire === src;
              return (
                <button
                  key={src}
                  onClick={() => handleWireChange(rowIdx, src)}
                  className={`
                    h-4 w-full border transition-colors
                    ${isActive
                      ? 'bg-[#2563EB] border-[#3B82F6]'
                      : 'bg-[#111] border-[#333] hover:border-[#555] hover:bg-[#1a1a1a]'
                    }
                  `}
                  title={`${getRowLabel(rowIdx)} → ${src}`}
                />
              );
            })}

            {/* Direction dropdown */}
            <select
              value={row.dir}
              onChange={(e) => handleDirChange(rowIdx, e.target.value as Direction)}
              className="bg-[#111] border border-[#333] text-[#e5e5e5] text-[8px] px-1 py-0 cursor-pointer hover:border-[#555]"
              style={{ width: '100%', height: '16px' }}
            >
              {DIRECTIONS.map((dir) => (
                <option key={dir} value={dir}>
                  {dir}
                </option>
              ))}
            </select>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
