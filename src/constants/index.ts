export const COLOR_PALETTE = [
  '#2563EB', '#ffffff', '#DC2626',
  '#16A34A', '#EAB308', '#9333EA',
  '#F97316', '#06B6D4', '#EC4899',
  '#525252', '#84CC16', '#000000'
];

export const GLYPH_PRESETS = [
  { name: 'standard', chars: ' .:-=+*#%@' },
  { name: 'blocks',   chars: ' ░▒▓█' },
  { name: 'minimal',  chars: ' .#' },
  { name: 'binary',   chars: '01' },
  { name: 'braille',  chars: '⠀⠁⠃⠇⡇⣇⣧⣷⣿' },
  { name: 'dense',    chars: ' .,;:!?*#$@' },
  { name: 'slashes',  chars: ' /\\|' },
  { name: 'matrix',   chars: '日ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘ' },
];

export const CANVAS_MAX_WIDTH = 1200;

export const TOOL_DESCRIPTIONS: Record<string, string> = {
  bitmapper:   'Output preserves transparency.',
  halftone:    'Simulates CMYK print process.',
  glyph:       'ASCII character mapping.',
  plotter:     'Topographic line plotting.',
  diffusion:   'Floyd-Steinberg error diffusion.',
  pixelsort:   'Glitch art pixel sorting.',
  stippling:   'Weighted random dot placement.',
  chromatic:   'RGB channel separation.',
  spiral:      'Continuous spiral line art.',
  quadtree:    'Adaptive fractal subdivision.',
  oldcb: 'Hardware data corruption.',
  circuitbender: 'Bit-level RGB patchbay with neighbor sampling.',
  circlepack:  'Packed circles with metaball blobbing.',
};
