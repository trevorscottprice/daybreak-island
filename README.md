# Daybreak Island - Layout Designer

A prototype website that allows users to design a layout for an imaginary island for a game.

![Daybreak Island](https://via.placeholder.com/800x400/1b2838/7ec8e3?text=Daybreak+Island)

## Features

- **62×62 Diamond Grid** - A rotated grid for isometric-style layouts
- **27 Unique Accessories** - From pine trees to a magical Tree of Life
- **Drag & Drop** - Intuitive placement with ghost preview
- **Pan & Zoom** - Navigate large layouts easily
- **Undo/Redo** - Up to 12 steps of history (Ctrl+Z / Ctrl+Y)
- **Winter Theme** - Beautiful snowy pixel art aesthetic

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Controls

| Action | Control |
|--------|---------|
| Place item | Drag from sidebar to grid |
| Remove item | Right-click OR select + Delete |
| Select item | Left-click |
| Pan view | Shift + drag OR middle mouse |
| Zoom | Scroll wheel |
| Undo | Ctrl + Z |
| Redo | Ctrl + Y |

## Accessories

### Decorations (1×1)
- Pine Tree, Ice Flower, Snow Bush, Stone Path, Wood Fence, Frozen Pond, Lamp Post

### Small Buildings (2×2)
- Tool Shed, Guard Post, Frozen Well, Reindeer Stable, Ice Shrine

### Medium Buildings (3×3)
- Log Cabin, Warm Bakery, Blacksmith, Cozy Tavern, Frost Library, Healer Hut, General Store, Ice Fishery, Craft Workshop, Watchtower

### Large Buildings (4×4)
- Town Hall, Northern Inn, Storehouse, Ice Cathedral

### Special (5×5)
- Tree of Life (unique - only 1 per island!)

## Tech Stack

- React 18
- Vite
- CSS3 (custom properties, animations)
- SVG sprites (pixel art style)

## License

MIT

