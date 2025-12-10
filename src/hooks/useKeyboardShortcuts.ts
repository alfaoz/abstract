import { useEffect } from 'react';
import { ToolType } from '../types';

interface KeyboardShortcutsConfig {
  onExport: () => void;
  onReset: () => void;
  onToolChange: (tool: ToolType) => void;
  onReRender: () => void;
}

export const useKeyboardShortcuts = (config: KeyboardShortcutsConfig) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modKey = isMac ? e.metaKey : e.ctrlKey;

      if (modKey && e.key === 'e') {
        e.preventDefault();
        config.onExport();
        return;
      }

      if (modKey && e.key === 'r') {
        e.preventDefault();
        config.onReset();
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        config.onReRender();
        return;
      }

      const toolMap: Record<string, ToolType> = {
        '1': 'bitmapper',
        '2': 'halftone',
        '3': 'glyph',
        '4': 'plotter',
        '5': 'diffusion'
      };

      if (toolMap[e.key]) {
        e.preventDefault();
        config.onToolChange(toolMap[e.key]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [config]);
};
