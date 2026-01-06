# Daybreak Island - Layout Designer

A prototype website that allows users to design a layout for an imaginary frozen winter island for a game.

---

## Island Grid

- **Size:** 62×62 tiles
- **Tile Size:** 64×64 pixels
- **Orientation:** Rotated 45° (diamond shape)
- **Terrain:** Completely flat, all tiles are buildable
- **Grid Lines:** Lightly visible

---

## Accessories

### 1×1 Decorations (7 types)
| Item | Description |
|------|-------------|
| Tree | Snowy pine tree |
| Flower | Winter flower |
| Shrub | Snow-covered bush |
| Pathway | Stone/ice path tile |
| Fence | Wooden fence segment |
| Water | Frozen water/ice tile |
| Streetlight | Lamp post |

### 2×2 Buildings (5 types)
Small winter structures (e.g., sheds, outposts, small cabins)

### 3×3 Buildings (10 types)
Medium winter buildings (e.g., houses, shops, workshops)

### 4×4 Buildings (4 types)
Large winter buildings (e.g., town hall, inn, warehouse)

### 5×5 Special
| Item | Description |
|------|-------------|
| Tree of Life | **Unique - only 1 allowed per island** |

**Total: 27 accessory types**

---

## Interaction & UX

### Placement
- Drag accessories from sidebar → drop onto island grid
- Items snap to grid on placement
- **No overlapping allowed**
- No other placement rules (any tile is valid)

### Removal
- Click to select + Delete key, or right-click to remove

### Rotation
- Not required - all accessories have fixed orientation

### Undo/Redo
- **Ctrl+Z:** Undo (up to 12 steps)
- **Ctrl+Y:** Redo (up to 12 steps)

### Quantities
- **Unlimited** for all accessories except Tree of Life
- **Tree of Life:** Limited to 1 per island

---

## Visual Style

- **Art Style:** Simple pixel art
- **Color Palette:** Snowy whites and blues
- **Sprites:** Generated 64×64px pixel art for 1×1 items, scaled appropriately for larger buildings

---

## Technical Specs

### Framework
- **React** (most widely used for interactive web UIs)
- CSS for styling

### Target Platform
- Desktop only (no mobile optimization needed)

### Features NOT included (for now)
- Save/load layouts
- Export to image
- Share via link
- User accounts

---

## Website Layout

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   ┌─────────────┐   ┌─────────────────────────────┐    │
│   │             │   │                             │    │
│   │   SIDEBAR   │   │                             │    │
│   │             │   │         ◇                   │    │
│   │  ─────────  │   │       ◇   ◇                 │    │
│   │  Decorations│   │     ◇   ◇   ◇               │    │
│   │  • Tree     │   │   ◇   ◇   ◇   ◇             │    │
│   │  • Flower   │   │     ◇   ◇   ◇    ISLAND     │    │
│   │  • Shrub    │   │       ◇   ◇      GRID       │    │
│   │  • ...      │   │         ◇       (62×62)     │    │
│   │             │   │                  Diamond    │    │
│   │  ─────────  │   │                             │    │
│   │  Buildings  │   │                             │    │
│   │  • 2×2      │   │                             │    │
│   │  • 3×3      │   │                             │    │
│   │  • 4×4      │   │                             │    │
│   │             │   │                             │    │
│   │  ─────────  │   │                             │    │
│   │  Special    │   │                             │    │
│   │  • Tree of  │   │                             │    │
│   │    Life     │   │                             │    │
│   │             │   │                             │    │
│   └─────────────┘   └─────────────────────────────┘    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Implementation Checklist

- [ ] Scaffold React project
- [ ] Generate pixel art sprites (27 types)
- [ ] Build rotated 62×62 diamond grid
- [ ] Implement sidebar with accessory categories
- [ ] Add drag-and-drop placement
- [ ] Add click/right-click removal
- [ ] Implement undo/redo system (12 steps)
- [ ] Enforce Tree of Life uniqueness
- [ ] Style with snowy winter theme
