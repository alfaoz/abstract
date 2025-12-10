# Digital Abstraction

A collection of image processing tools for creating various artistic effects.

## Features

- **Bitmapper**: Creates blocky, pixelated abstractions with configurable grid density and color
- **Halftone**: Simulates CMYK print process with adjustable dot patterns
- **Glyph**: ASCII art generator with multiple character presets
- **Plotter**: Topographic line plotting effect
- **Diffusion**: Error diffusion dithering with multiple algorithms (Floyd-Steinberg, Atkinson, Lite)

## Project Structure

```
src/
├── components/         # React UI components
│   ├── controls/       # Tool-specific control panels
│   ├── Canvas.tsx      # Canvas display component
│   ├── Sidebar.tsx     # Main sidebar layout
│   └── ...
├── engines/            # Rendering engines (one per tool)
│   ├── BaseEngine.ts   # Shared base class
│   ├── BitmapperEngine.ts
│   ├── HalftoneEngine.ts
│   └── ...
├── utils/              # Shared utilities
│   └── canvas.ts       # Canvas operations (scaling, pixel sampling, etc.)
├── types/              # TypeScript type definitions
├── constants/          # App constants (colors, presets, etc.)
└── App.tsx             # Main application
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Architecture

### Rendering Engines

Each tool has its own rendering engine that extends `BaseEngine`:

- Shared canvas setup logic in `BaseEngine`
- Tool-specific rendering in individual engine classes
- Clean separation of concerns

### Adding New Tools

1. Create a new engine in `src/engines/NewEngine.ts`
2. Define settings interface in `src/types/index.ts`
3. Create controls component in `src/components/controls/NewControls.tsx`
4. Add tool to `ToolType` union and update `App.tsx`

## License

© 2025 alfaoz.dev
