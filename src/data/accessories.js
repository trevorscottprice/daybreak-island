// All accessory definitions for Daybreak Island

export const ACCESSORIES = {
  // 1×1 Decorations
  decorations: [
    { id: 'tree', name: 'Pine Tree', size: 1, category: 'decorations' },
    { id: 'flower', name: 'Ice Flower', size: 1, category: 'decorations' },
    { id: 'shrub', name: 'Snow Bush', size: 1, category: 'decorations' },
    { id: 'pathway', name: 'Stone Path', size: 1, category: 'decorations' },
    { id: 'dirtpath', name: 'Dirt Path', size: 1, category: 'decorations' },
    { id: 'fence', name: 'Wood Fence', size: 1, category: 'decorations' },
    { id: 'water', name: 'Heated Pool', size: 1, category: 'decorations' },
    { id: 'streetlight', name: 'Lamp Post', size: 1, category: 'decorations' },
  ],

  // 2×2 Buildings
  buildings2x2: [
    { id: 'shed', name: 'Tool Shed', size: 2, category: 'buildings2x2' },
    { id: 'outpost', name: 'Guard Post', size: 2, category: 'buildings2x2' },
    { id: 'well', name: 'Frozen Well', size: 2, category: 'buildings2x2' },
    { id: 'stable', name: 'Reindeer Stable', size: 2, category: 'buildings2x2' },
    { id: 'shrine', name: 'Ice Shrine', size: 2, category: 'buildings2x2' },
  ],

  // 3×3 Buildings
  buildings3x3: [
    { id: 'cabin', name: 'Log Cabin', size: 3, category: 'buildings3x3' },
    { id: 'bakery', name: 'Warm Bakery', size: 3, category: 'buildings3x3' },
    { id: 'smithy', name: 'Blacksmith', size: 3, category: 'buildings3x3' },
    { id: 'tavern', name: 'Cozy Tavern', size: 3, category: 'buildings3x3' },
    { id: 'library', name: 'Frost Library', size: 3, category: 'buildings3x3' },
    { id: 'clinic', name: 'Healer Hut', size: 3, category: 'buildings3x3' },
    { id: 'shop', name: 'General Store', size: 3, category: 'buildings3x3' },
    { id: 'fishery', name: 'Ice Fishery', size: 3, category: 'buildings3x3' },
    { id: 'workshop', name: 'Craft Workshop', size: 3, category: 'buildings3x3' },
    { id: 'watchtower', name: 'Watchtower', size: 3, category: 'buildings3x3' },
    { id: 'basicdock', name: 'Basic Dock', size: 3, category: 'buildings3x3' },
  ],

  // 4×4 Buildings
  buildings4x4: [
    { id: 'townhall', name: 'Town Hall', size: 4, category: 'buildings4x4' },
    { id: 'inn', name: 'Northern Inn', size: 4, category: 'buildings4x4' },
    { id: 'warehouse', name: 'Storehouse', size: 4, category: 'buildings4x4' },
    { id: 'cathedral', name: 'Ice Cathedral', size: 4, category: 'buildings4x4' },
    { id: 'astrallake', name: 'Astral Lake', size: 4, category: 'buildings4x4' },
  ],

  // 5×5 Special
  special: [
    { id: 'treeoflife', name: 'Tree of Life', size: 5, category: 'special', unique: true },
  ],
};

// Flat list of all accessories
export const ALL_ACCESSORIES = [
  ...ACCESSORIES.decorations,
  ...ACCESSORIES.buildings2x2,
  ...ACCESSORIES.buildings3x3,
  ...ACCESSORIES.buildings4x4,
  ...ACCESSORIES.special,
];

// Get accessory by ID
export const getAccessory = (id) => ALL_ACCESSORIES.find(a => a.id === id);

// Category display names
export const CATEGORY_NAMES = {
  decorations: 'Decorations (1×1)',
  buildings2x2: 'Small Buildings (2×2)',
  buildings3x3: 'Medium Buildings (3×3)',
  buildings4x4: 'Large Buildings (4×4)',
  special: 'Special (5×5)',
};

