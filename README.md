# 3D Tetris

A modern 3D Tetris game built with React, TypeScript, and Three.js.

## Features

- **3D Gameplay**: Classic Tetris reimagined in three dimensions
- **4 Difficulty Levels**: Easy, Normal, Hard, and Expert with varying grid sizes and speeds
- **Camera Modes**: Switch between manual and auto camera controls
- **Ghost Block**: Preview where your piece will land
- **Next Preview**: See upcoming pieces
- **Hold Function**: Store a piece for later use
- **High Score System**: Track your best scores with local rankings
- **Pause/Resume**: Pause anytime with the P key

## How to Play

### Controls

**Movement**
- `←/→` - Move left/right
- `↑/↓` - Move forward/backward
- `Space` - Hard drop (instant placement)

**Rotation**
- `A/D` - Rotate around Y-axis (left/right)
- `W/S` - Rotate around X-axis (forward/backward)
- `Q/E` - Rotate around Z-axis (roll)

**Game Controls**
- `P` - Pause/Resume game
- `C` - Hold current piece (swap with held piece)
- `R` - Restart game

**Camera** (Manual Mode)
- Mouse drag - Rotate camera view
- Mouse wheel - Zoom in/out

### Game Rules

1. **Objective**: Clear horizontal layers by filling them completely with blocks
2. **Scoring**:
   - Single layer: 100 points
   - Multiple layers cleared at once earn bonus points
   - Score increases with level
3. **Level Up**: Every 10 lines cleared increases the level and fall speed
4. **Game Over**: When pieces stack up to the top of the grid

### Difficulty Levels

- **Easy**: 8×8×16 grid, slower speed, ghost block enabled
- **Normal**: 10×10×20 grid, standard speed, ghost block enabled
- **Hard**: 10×10×25 grid, faster speed, ghost block enabled
- **Expert**: 12×12×30 grid, maximum speed, no ghost block

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Three.js helpers

## Development

The project is structured as follows:

```
src/
├── components/        # React components
│   ├── 3D/           # Three.js 3D components
│   ├── Screens/      # Game screens (Menu, Game, etc.)
│   └── UI/           # UI components
├── game/             # Game logic
│   └── logic/        # Core game mechanics
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## License

MIT
