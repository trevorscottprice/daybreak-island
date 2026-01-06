// Pixel art sprites for Daybreak Island
// All sprites are SVG-based for crisp scaling

import React from 'react';

// Base size for 1x1 tile
const BASE = 64;

// Color palette
const C = {
  // Snow & Ice
  snow: '#f0f8ff',
  snowMid: '#d4e8f2',
  snowDark: '#a8c5d6',
  ice: '#7ec8e3',
  iceDeep: '#4a90a4',
  iceDark: '#2d5a6e',
  
  // Wood & Nature
  wood: '#8b6914',
  woodDark: '#5c4a0f',
  woodLight: '#c9a227',
  bark: '#4a3520',
  
  // Foliage
  pine: '#2d5a3a',
  pineDark: '#1a3d28',
  pineLight: '#4a8c5c',
  pineSnow: '#c8e6d0',
  
  // Stone
  stone: '#6b7b8c',
  stoneDark: '#4a5a68',
  stoneLight: '#8c9cac',
  
  // Dirt
  dirt: '#8b7355',
  dirtDark: '#5c4a3a',
  dirtLight: '#a89070',
  
  // Building colors
  roof: '#8b4538',
  roofDark: '#5c2d25',
  roofSnow: '#e8f0f4',
  wall: '#c9b896',
  wallDark: '#a89878',
  wallLight: '#e8dcc8',
  
  // Accents
  gold: '#ffd700',
  glow: '#fffacd',
  warmLight: '#ffaa44',
  flower: '#ff6b9d',
  flowerCenter: '#ffd93d',
  
  // Special
  lifeGreen: '#4ecdc4',
  lifePurple: '#9b5de5',
  lifeGlow: '#e8f8f5',
  
  // Additional accents
  sunset: '#f4845f',
  aurora: '#4ecdc4',
  auroraGreen: '#2db8a8',
};

// ============================================
// 1×1 DECORATIONS
// ============================================

export const TreeSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Trunk */}
    <rect x="28" y="48" width="8" height="12" fill={C.woodDark} />
    <rect x="30" y="48" width="4" height="12" fill={C.wood} />
    
    {/* Tree layers */}
    <polygon points="32,4 48,24 40,24 52,40 42,40 54,56 10,56 22,40 12,40 24,24 16,24" fill={C.pine} />
    <polygon points="32,4 44,20 38,20 48,34 40,34 50,50 32,50 32,4" fill={C.pineDark} />
    
    {/* Snow on branches */}
    <polygon points="32,4 36,10 28,10" fill={C.snow} />
    <polygon points="24,24 40,24 36,20 28,20" fill={C.snowMid} />
    <polygon points="20,40 44,40 38,34 26,34" fill={C.snow} />
    <rect x="14" y="54" width="36" height="4" fill={C.snowMid} />
  </svg>
);

export const FlowerSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Stem */}
    <rect x="30" y="32" width="4" height="24" fill={C.pineLight} />
    <rect x="30" y="48" width="4" height="8" fill={C.pine} />
    
    {/* Leaves */}
    <ellipse cx="24" cy="44" rx="6" ry="4" fill={C.pineLight} />
    <ellipse cx="40" cy="48" rx="6" ry="4" fill={C.pine} />
    
    {/* Petals */}
    <circle cx="32" cy="20" r="8" fill={C.flower} />
    <circle cx="22" cy="26" r="7" fill={C.flower} />
    <circle cx="42" cy="26" r="7" fill={C.flower} />
    <circle cx="24" cy="36" r="6" fill={C.flower} />
    <circle cx="40" cy="36" r="6" fill={C.flower} />
    
    {/* Center */}
    <circle cx="32" cy="28" r="6" fill={C.flowerCenter} />
    
    {/* Snow dusting */}
    <circle cx="30" cy="18" r="3" fill={C.snow} opacity="0.7" />
  </svg>
);

export const ShrubSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Main bush shape */}
    <ellipse cx="32" cy="44" rx="24" ry="16" fill={C.pine} />
    <ellipse cx="24" cy="36" rx="14" ry="12" fill={C.pineLight} />
    <ellipse cx="42" cy="38" rx="12" ry="10" fill={C.pine} />
    <ellipse cx="32" cy="30" rx="16" ry="12" fill={C.pineLight} />
    
    {/* Snow cover */}
    <ellipse cx="32" cy="28" rx="14" ry="6" fill={C.snow} />
    <ellipse cx="22" cy="34" rx="8" ry="4" fill={C.snowMid} />
    <ellipse cx="44" cy="36" rx="8" ry="4" fill={C.snowMid} />
    <ellipse cx="32" cy="48" rx="18" ry="4" fill={C.snowDark} />
  </svg>
);

export const PathwaySprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Base diamond - full size, no border */}
    <polygon points="32,0 64,32 32,64 0,32" fill={C.stone} />
    
    {/* Stone tile pattern - fills entire diamond seamlessly */}
    <polygon points="32,0 48,16 32,32 16,16" fill={C.stoneLight} />
    <polygon points="48,16 64,32 48,48 32,32" fill={C.stone} />
    <polygon points="32,32 48,48 32,64 16,48" fill={C.stoneLight} />
    <polygon points="16,16 32,32 16,48 0,32" fill={C.stone} />
    
    {/* Subtle grout/crack lines */}
    <line x1="0" y1="32" x2="64" y2="32" stroke={C.stoneDark} strokeWidth="1" opacity="0.5" />
    <line x1="32" y1="0" x2="32" y2="64" stroke={C.stoneDark} strokeWidth="1" opacity="0.5" />
    <line x1="16" y1="16" x2="48" y2="48" stroke={C.stoneDark} strokeWidth="1" opacity="0.3" />
    <line x1="48" y1="16" x2="16" y2="48" stroke={C.stoneDark} strokeWidth="1" opacity="0.3" />
  </svg>
);

export const DirtPathSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Base diamond - earthy dirt */}
    <polygon points="32,0 64,32 32,64 0,32" fill={C.dirt} />
    
    {/* Worn path texture - lighter center where foot traffic is */}
    <polygon points="32,8 56,32 32,56 8,32" fill={C.dirtLight} opacity="0.6" />
    <polygon points="32,16 48,32 32,48 16,32" fill={C.dirtLight} opacity="0.4" />
    
    {/* Dirt patches and texture variation */}
    <ellipse cx="24" cy="20" rx="6" ry="4" fill={C.dirtDark} opacity="0.5" />
    <ellipse cx="44" cy="40" rx="5" ry="3" fill={C.dirtDark} opacity="0.4" />
    <ellipse cx="20" cy="44" rx="4" ry="3" fill={C.dirtDark} opacity="0.45" />
    <ellipse cx="40" cy="24" rx="5" ry="4" fill={C.dirtDark} opacity="0.35" />
    
    {/* Small pebbles scattered */}
    <circle cx="28" cy="28" r="2" fill={C.stoneDark} opacity="0.6" />
    <circle cx="38" cy="36" r="1.5" fill={C.stone} opacity="0.5" />
    <circle cx="22" cy="36" r="1.5" fill={C.stoneDark} opacity="0.5" />
    <circle cx="42" cy="28" r="1" fill={C.stone} opacity="0.4" />
    <circle cx="32" cy="44" r="1.5" fill={C.stoneDark} opacity="0.5" />
    <circle cx="32" cy="20" r="1" fill={C.stone} opacity="0.45" />
    
    {/* Subtle worn tracks/ruts */}
    <line x1="20" y1="20" x2="44" y2="44" stroke={C.dirtDark} strokeWidth="2" opacity="0.25" />
    <line x1="44" y1="20" x2="20" y2="44" stroke={C.dirtDark} strokeWidth="2" opacity="0.2" />
  </svg>
);

export const FenceSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Posts */}
    <rect x="8" y="16" width="8" height="40" fill={C.wood} />
    <rect x="8" y="16" width="3" height="40" fill={C.woodLight} />
    <rect x="48" y="16" width="8" height="40" fill={C.wood} />
    <rect x="48" y="16" width="3" height="40" fill={C.woodLight} />
    
    {/* Post tops */}
    <polygon points="8,16 12,8 16,16" fill={C.wood} />
    <polygon points="48,16 52,8 56,16" fill={C.wood} />
    
    {/* Rails */}
    <rect x="4" y="24" width="56" height="6" fill={C.woodDark} />
    <rect x="4" y="24" width="56" height="2" fill={C.wood} />
    <rect x="4" y="40" width="56" height="6" fill={C.woodDark} />
    <rect x="4" y="40" width="56" height="2" fill={C.wood} />
    
    {/* Snow on top */}
    <ellipse cx="12" cy="10" rx="6" ry="4" fill={C.snow} />
    <ellipse cx="52" cy="10" rx="6" ry="4" fill={C.snow} />
    <rect x="4" y="22" width="56" height="3" fill={C.snowMid} />
  </svg>
);

export const WaterSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Water base - deep blue */}
    <polygon points="32,0 64,32 32,64 0,32" fill="#2d5a7b" />
    
    {/* Darker depth in center */}
    <polygon points="32,10 54,32 32,54 10,32" fill="#1a3d5c" opacity="0.5" />
    
    {/* Wave ripples - curved lines */}
    <path d="M12,24 Q22,20 32,24 Q42,28 52,24" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.7" />
    <path d="M16,32 Q26,28 36,32 Q46,36 56,32" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.6" />
    <path d="M12,40 Q22,36 32,40 Q42,44 52,40" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.5" />
    
    {/* Light reflections - shimmer effect */}
    <ellipse cx="24" cy="22" rx="6" ry="3" fill="#7ec8e3" opacity="0.6" />
    <ellipse cx="40" cy="30" rx="4" ry="2" fill="#7ec8e3" opacity="0.4" />
    <ellipse cx="28" cy="42" rx="5" ry="2" fill="#7ec8e3" opacity="0.3" />
    
    {/* Bright highlight spots */}
    <circle cx="22" cy="20" r="2" fill="#a8d8ea" opacity="0.8" />
    <circle cx="42" cy="28" r="1.5" fill="#a8d8ea" opacity="0.6" />
  </svg>
);

export const StreetlightSprite = ({ size = BASE }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ imageRendering: 'pixelated' }}>
    {/* Warm light glow - contained within bounds */}
    <ellipse cx="32" cy="18" rx="12" ry="10" fill={C.warmLight} opacity="0.2" />
    <ellipse cx="32" cy="16" rx="8" ry="6" fill={C.glow} opacity="0.3" />
    
    {/* Base/foundation */}
    <rect x="27" y="54" width="10" height="6" fill={C.stoneDark} />
    <rect x="26" y="56" width="12" height="6" fill={C.stone} />
    
    {/* Pole - elegant tapered design */}
    <polygon points="30,52 34,52 33,28 31,28" fill={C.stoneDark} />
    <polygon points="30,52 32,52 32,28 31,28" fill={C.stone} />
    
    {/* Decorative collar on pole */}
    <ellipse cx="32" cy="42" rx="3" ry="1.5" fill={C.stone} />
    <ellipse cx="32" cy="42" rx="2" ry="1" fill={C.stoneLight} />
    
    {/* Lantern frame - compact hexagonal glass lamp */}
    <polygon points="32,8 38,11 38,22 32,25 26,22 26,11" fill={C.stoneDark} />
    <polygon points="32,10 36,12 36,21 32,23 28,21 28,12" fill={C.warmLight} opacity="0.85" />
    <polygon points="32,10 36,12 36,21 32,21 32,10" fill={C.glow} opacity="0.5" />
    
    {/* Lantern top cap */}
    <polygon points="32,6 40,10 24,10" fill={C.stoneDark} />
    <polygon points="32,6 40,10 32,10" fill={C.stone} />
    
    {/* Finial on top */}
    <circle cx="32" cy="5" r="2" fill={C.stone} />
    <circle cx="32" cy="5" r="1" fill={C.gold} />
    
    {/* Lantern bottom point */}
    <polygon points="32,27 36,24 28,24" fill={C.stoneDark} />
    
    {/* Inner flame/light detail */}
    <ellipse cx="32" cy="16" rx="3" ry="5" fill={C.glow} />
    <ellipse cx="32" cy="15" rx="1.5" ry="2.5" fill={C.snow} />
    
    {/* Snow on lantern top */}
    <ellipse cx="32" cy="6" rx="6" ry="2" fill={C.snow} />
    
    {/* Snow at base */}
    <ellipse cx="32" cy="58" rx="8" ry="3" fill={C.snowMid} />
  </svg>
);

// ============================================
// 2×2 BUILDINGS (128×128)
// ============================================

export const ShedSprite = ({ size = BASE * 2 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="64" cy="120" rx="50" ry="8" fill={C.iceDark} opacity="0.3" />
    
    {/* Base/foundation */}
    <rect x="16" y="100" width="96" height="16" fill={C.stoneDark} />
    
    {/* Walls */}
    <rect x="20" y="48" width="88" height="56" fill={C.wall} />
    <rect x="20" y="48" width="44" height="56" fill={C.wallLight} />
    
    {/* Door */}
    <rect x="50" y="68" width="28" height="36" fill={C.woodDark} />
    <rect x="54" y="72" width="20" height="28" fill={C.wood} />
    <circle cx="70" cy="86" r="3" fill={C.gold} />
    
    {/* Window */}
    <rect x="28" y="60" width="16" height="16" fill={C.iceDeep} />
    <rect x="30" y="62" width="12" height="12" fill={C.ice} />
    <rect x="35" y="62" width="2" height="12" fill={C.wallDark} />
    
    {/* Roof */}
    <polygon points="8,52 64,16 120,52" fill={C.roof} />
    <polygon points="64,16 120,52 64,52" fill={C.roofDark} />
    
    {/* Snow on roof */}
    <polygon points="12,50 64,18 116,50 64,42" fill={C.snow} />
    <polygon points="64,18 116,50 64,42" fill={C.snowMid} />
  </svg>
);

export const OutpostSprite = ({ size = BASE * 2 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="64" cy="120" rx="40" ry="8" fill={C.iceDark} opacity="0.3" />
    
    {/* Base */}
    <rect x="32" y="104" width="64" height="12" fill={C.stoneDark} />
    
    {/* Tower body */}
    <rect x="36" y="40" width="56" height="68" fill={C.stone} />
    <rect x="36" y="40" width="28" height="68" fill={C.stoneLight} />
    
    {/* Battlements */}
    <rect x="32" y="32" width="12" height="16" fill={C.stone} />
    <rect x="52" y="32" width="12" height="16" fill={C.stone} />
    <rect x="72" y="32" width="12" height="16" fill={C.stone} />
    <rect x="88" y="32" width="8" height="16" fill={C.stoneDark} />
    
    {/* Window slits */}
    <rect x="44" y="56" width="4" height="12" fill={C.iceDark} />
    <rect x="68" y="56" width="4" height="12" fill={C.iceDark} />
    <rect x="56" y="80" width="16" height="24" fill={C.woodDark} />
    
    {/* Snow */}
    <rect x="32" y="30" width="12" height="4" fill={C.snow} />
    <rect x="52" y="30" width="12" height="4" fill={C.snow} />
    <rect x="72" y="30" width="12" height="4" fill={C.snowMid} />
    <rect x="88" y="30" width="8" height="4" fill={C.snowDark} />
  </svg>
);

export const WellSprite = ({ size = BASE * 2 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="64" cy="116" rx="44" ry="10" fill={C.iceDark} opacity="0.3" />
    
    {/* Well base */}
    <ellipse cx="64" cy="100" rx="40" ry="16" fill={C.stoneDark} />
    <ellipse cx="64" cy="96" rx="40" ry="16" fill={C.stone} />
    <ellipse cx="64" cy="96" rx="32" ry="12" fill={C.iceDeep} />
    <ellipse cx="64" cy="96" rx="28" ry="10" fill={C.ice} />
    
    {/* Ice in well */}
    <ellipse cx="60" cy="94" rx="12" ry="4" fill={C.snow} opacity="0.6" />
    
    {/* Posts */}
    <rect x="24" y="44" width="8" height="56" fill={C.wood} />
    <rect x="96" y="44" width="8" height="56" fill={C.woodDark} />
    
    {/* Roof */}
    <polygon points="64,16 112,48 16,48" fill={C.roof} />
    <polygon points="64,16 112,48 64,48" fill={C.roofDark} />
    
    {/* Bucket */}
    <rect x="56" y="56" width="16" height="20" fill={C.wood} />
    <rect x="54" y="54" width="20" height="4" fill={C.stoneDark} />
    
    {/* Snow */}
    <polygon points="64,16 108,46 20,46 64,30" fill={C.snow} />
    <rect x="24" y="42" width="8" height="4" fill={C.snowMid} />
    <rect x="96" y="42" width="8" height="4" fill={C.snowMid} />
  </svg>
);

export const StableSprite = ({ size = BASE * 2 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="64" cy="120" rx="52" ry="8" fill={C.iceDark} opacity="0.3" />
    
    {/* Base */}
    <rect x="12" y="108" width="104" height="8" fill={C.stoneDark} />
    
    {/* Main structure */}
    <rect x="16" y="52" width="96" height="60" fill={C.wood} />
    <rect x="16" y="52" width="48" height="60" fill={C.woodLight} />
    
    {/* Large door */}
    <rect x="36" y="64" width="56" height="48" fill={C.woodDark} />
    <rect x="40" y="68" width="24" height="40" fill={C.bark} />
    <rect x="68" y="68" width="20" height="40" fill={C.woodDark} />
    <rect x="62" y="68" width="4" height="40" fill={C.wood} />
    
    {/* Hay */}
    <rect x="44" y="96" width="16" height="12" fill={C.woodLight} />
    
    {/* Roof */}
    <polygon points="4,56 64,20 124,56" fill={C.roof} />
    <polygon points="64,20 124,56 64,56" fill={C.roofDark} />
    
    {/* Snow */}
    <polygon points="8,54 64,22 120,54 64,44" fill={C.snow} />
    <polygon points="64,22 120,54 64,44" fill={C.snowMid} />
  </svg>
);

export const ShrineSprite = ({ size = BASE * 2 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" style={{ imageRendering: 'pixelated' }}>
    {/* Glow */}
    <ellipse cx="64" cy="80" rx="40" ry="30" fill={C.ice} opacity="0.2" />
    
    {/* Base platform */}
    <rect x="24" y="100" width="80" height="16" fill={C.stoneDark} />
    <rect x="28" y="96" width="72" height="8" fill={C.stone} />
    <rect x="32" y="92" width="64" height="8" fill={C.stoneLight} />
    
    {/* Pillars */}
    <rect x="36" y="52" width="8" height="44" fill={C.ice} />
    <rect x="84" y="52" width="8" height="44" fill={C.iceDeep} />
    
    {/* Crystal */}
    <polygon points="64,24 80,56 64,72 48,56" fill={C.ice} />
    <polygon points="64,24 80,56 64,56" fill={C.iceDeep} />
    <polygon points="64,36 72,52 64,60 56,52" fill={C.snow} opacity="0.6" />
    
    {/* Top ornament */}
    <polygon points="64,12 68,24 60,24" fill={C.gold} />
    
    {/* Snow */}
    <rect x="36" y="50" width="8" height="4" fill={C.snow} />
    <rect x="84" y="50" width="8" height="4" fill={C.snowMid} />
    <ellipse cx="64" cy="92" rx="28" ry="4" fill={C.snowMid} />
  </svg>
);

// ============================================
// 3×3 BUILDINGS (192×192)
// ============================================

export const CabinSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="20" y="160" width="152" height="16" fill={C.stoneDark} />
    
    {/* Log walls */}
    <rect x="24" y="72" width="144" height="92" fill={C.wood} />
    <rect x="24" y="72" width="72" height="92" fill={C.woodLight} />
    
    {/* Log lines */}
    {[80, 92, 104, 116, 128, 140, 152].map(y => (
      <React.Fragment key={y}>
        <rect x="24" y={y} width="144" height="2" fill={C.woodDark} />
      </React.Fragment>
    ))}
    
    {/* Door */}
    <rect x="76" y="108" width="40" height="56" fill={C.woodDark} />
    <rect x="80" y="112" width="32" height="48" fill={C.bark} />
    <circle cx="104" cy="136" r="4" fill={C.gold} />
    
    {/* Windows */}
    <rect x="36" y="92" width="28" height="28" fill={C.iceDeep} />
    <rect x="40" y="96" width="20" height="20" fill={C.ice} />
    <rect x="49" y="96" width="2" height="20" fill={C.wood} />
    <rect x="40" y="105" width="20" height="2" fill={C.wood} />
    
    <rect x="128" y="92" width="28" height="28" fill={C.iceDeep} />
    <rect x="132" y="96" width="20" height="20" fill={C.ice} />
    <rect x="141" y="96" width="2" height="20" fill={C.wood} />
    <rect x="132" y="105" width="20" height="2" fill={C.wood} />
    
    {/* Roof */}
    <polygon points="8,76 96,24 184,76" fill={C.roof} />
    <polygon points="96,24 184,76 96,76" fill={C.roofDark} />
    
    {/* Chimney */}
    <rect x="140" y="32" width="20" height="32" fill={C.stoneDark} />
    <rect x="140" y="32" width="10" height="32" fill={C.stone} />
    <ellipse cx="150" cy="28" rx="4" ry="6" fill={C.snowMid} opacity="0.6" />
    
    {/* Snow on roof */}
    <polygon points="12,74 96,26 180,74 96,58" fill={C.snow} />
    <polygon points="96,26 180,74 96,58" fill={C.snowMid} />
  </svg>
);

export const BakerySprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="160" width="160" height="16" fill={C.stoneDark} />
    
    {/* Walls */}
    <rect x="20" y="64" width="152" height="100" fill={C.wall} />
    <rect x="20" y="64" width="76" height="100" fill={C.wallLight} />
    
    {/* Storefront */}
    <rect x="28" y="100" width="56" height="64" fill={C.woodDark} />
    <rect x="32" y="104" width="48" height="44" fill={C.ice} />
    <rect x="36" y="108" width="40" height="36" fill={C.warmLight} opacity="0.3" />
    
    {/* Bread display */}
    <ellipse cx="46" cy="130" rx="8" ry="6" fill={C.woodLight} />
    <ellipse cx="62" cy="132" rx="6" ry="5" fill={C.wood} />
    
    {/* Door */}
    <rect x="108" y="108" width="36" height="56" fill={C.woodDark} />
    <rect x="112" y="112" width="28" height="48" fill={C.wood} />
    <circle cx="132" cy="136" r="3" fill={C.gold} />
    
    {/* Upper window */}
    <rect x="60" y="72" width="32" height="20" fill={C.iceDeep} />
    <rect x="64" y="76" width="24" height="12" fill={C.ice} />
    
    {/* Sign */}
    <rect x="100" y="76" width="52" height="20" fill={C.wood} />
    <text x="126" y="90" fontSize="10" fill={C.snow} textAnchor="middle" fontFamily="serif">BAKERY</text>
    
    {/* Roof */}
    <polygon points="8,68 96,24 184,68" fill={C.roof} />
    <polygon points="96,24 184,68 96,68" fill={C.roofDark} />
    
    {/* Chimney with smoke */}
    <rect x="48" y="28" width="20" height="32" fill={C.stoneDark} />
    <rect x="48" y="28" width="10" height="32" fill={C.stone} />
    <ellipse cx="58" cy="20" rx="6" ry="8" fill={C.snowMid} opacity="0.5" />
    <ellipse cx="62" cy="12" rx="4" ry="6" fill={C.snowMid} opacity="0.3" />
    
    {/* Snow */}
    <polygon points="12,66 96,26 180,66 96,52" fill={C.snow} />
    <polygon points="96,26 180,66 96,52" fill={C.snowMid} />
  </svg>
);

export const SmithySprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="156" width="160" height="20" fill={C.stoneDark} />
    
    {/* Stone walls */}
    <rect x="20" y="60" width="152" height="100" fill={C.stone} />
    <rect x="20" y="60" width="76" height="100" fill={C.stoneLight} />
    
    {/* Forge opening */}
    <rect x="28" y="100" width="48" height="60" fill={C.bark} />
    <rect x="32" y="104" width="40" height="40" fill={C.sunset} />
    <rect x="36" y="108" width="32" height="28" fill={C.warmLight} />
    
    {/* Anvil outside */}
    <rect x="120" y="140" width="28" height="20" fill={C.stoneDark} />
    <rect x="116" y="136" width="36" height="8" fill={C.stone} />
    
    {/* Door */}
    <rect x="88" y="104" width="32" height="56" fill={C.woodDark} />
    <rect x="92" y="108" width="24" height="48" fill={C.wood} />
    
    {/* Windows */}
    <rect x="132" y="72" width="28" height="24" fill={C.iceDeep} />
    <rect x="136" y="76" width="20" height="16" fill={C.warmLight} opacity="0.4" />
    
    {/* Large chimney */}
    <rect x="32" y="20" width="40" height="48" fill={C.stoneDark} />
    <rect x="32" y="20" width="20" height="48" fill={C.stone} />
    <ellipse cx="52" cy="14" rx="8" ry="10" fill={C.stoneDark} opacity="0.4" />
    
    {/* Roof */}
    <polygon points="76,64 140,32 184,64" fill={C.roof} />
    <polygon points="140,32 184,64 140,64" fill={C.roofDark} />
    
    {/* Snow */}
    <polygon points="80,62 140,34 180,62 140,54" fill={C.snow} />
    <rect x="32" y="18" width="40" height="4" fill={C.snowMid} />
  </svg>
);

export const TavernSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="160" width="160" height="16" fill={C.stoneDark} />
    
    {/* Main building */}
    <rect x="20" y="56" width="152" height="108" fill={C.wall} />
    <rect x="20" y="56" width="76" height="108" fill={C.wallLight} />
    
    {/* Large windows with warm glow */}
    <rect x="28" y="92" width="40" height="32" fill={C.iceDeep} />
    <rect x="32" y="96" width="32" height="24" fill={C.warmLight} opacity="0.5" />
    <rect x="47" y="96" width="2" height="24" fill={C.wood} />
    
    <rect x="124" y="92" width="40" height="32" fill={C.iceDeep} />
    <rect x="128" y="96" width="32" height="24" fill={C.warmLight} opacity="0.5" />
    <rect x="143" y="96" width="2" height="24" fill={C.wood} />
    
    {/* Door */}
    <rect x="76" y="104" width="40" height="60" fill={C.woodDark} />
    <rect x="80" y="108" width="32" height="52" fill={C.wood} />
    <rect x="94" y="108" width="4" height="52" fill={C.woodDark} />
    <circle cx="88" cy="134" r="3" fill={C.gold} />
    <circle cx="104" cy="134" r="3" fill={C.gold} />
    
    {/* Sign */}
    <rect x="72" y="60" width="48" height="28" fill={C.wood} />
    <text x="96" y="78" fontSize="10" fill={C.snow} textAnchor="middle" fontFamily="serif">TAVERN</text>
    
    {/* Second floor windows */}
    <rect x="36" y="64" width="24" height="20" fill={C.iceDeep} />
    <rect x="132" y="64" width="24" height="20" fill={C.iceDeep} />
    <rect x="40" y="68" width="16" height="12" fill={C.warmLight} opacity="0.3" />
    <rect x="136" y="68" width="16" height="12" fill={C.warmLight} opacity="0.3" />
    
    {/* Roof */}
    <polygon points="8,60 96,16 184,60" fill={C.roof} />
    <polygon points="96,16 184,60 96,60" fill={C.roofDark} />
    
    {/* Chimney */}
    <rect x="140" y="24" width="20" height="28" fill={C.stoneDark} />
    <ellipse cx="150" cy="18" rx="4" ry="6" fill={C.snowMid} opacity="0.4" />
    
    {/* Snow */}
    <polygon points="12,58 96,18 180,58 96,46" fill={C.snow} />
    <polygon points="96,18 180,58 96,46" fill={C.snowMid} />
  </svg>
);

export const LibrarySprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation with steps */}
    <rect x="12" y="160" width="168" height="16" fill={C.stoneDark} />
    <rect x="60" y="152" width="72" height="12" fill={C.stone} />
    <rect x="68" y="144" width="56" height="12" fill={C.stoneLight} />
    
    {/* Main building */}
    <rect x="20" y="52" width="152" height="96" fill={C.stoneLight} />
    <rect x="20" y="52" width="76" height="96" fill={C.snow} />
    
    {/* Columns */}
    <rect x="32" y="60" width="12" height="88" fill={C.stone} />
    <rect x="60" y="60" width="12" height="88" fill={C.stone} />
    <rect x="120" y="60" width="12" height="88" fill={C.stoneDark} />
    <rect x="148" y="60" width="12" height="88" fill={C.stoneDark} />
    
    {/* Door */}
    <rect x="80" y="100" width="32" height="48" fill={C.woodDark} />
    <rect x="84" y="104" width="24" height="40" fill={C.wood} />
    <rect x="94" y="104" width="4" height="40" fill={C.woodDark} />
    
    {/* Windows */}
    <rect x="36" y="72" width="20" height="24" fill={C.iceDeep} />
    <rect x="136" y="72" width="20" height="24" fill={C.iceDeep} />
    <rect x="40" y="76" width="12" height="16" fill={C.ice} />
    <rect x="140" y="76" width="12" height="16" fill={C.ice} />
    
    {/* Pediment */}
    <polygon points="8,56 96,20 184,56" fill={C.stoneLight} />
    <polygon points="96,20 184,56 96,56" fill={C.stone} />
    
    {/* Book symbol in pediment */}
    <rect x="84" y="36" width="24" height="16" fill={C.roof} />
    <rect x="88" y="38" width="8" height="12" fill={C.snow} />
    <rect x="100" y="38" width="4" height="12" fill={C.snow} />
    
    {/* Snow */}
    <polygon points="12,54 96,22 180,54 96,44" fill={C.snow} />
    <rect x="32" y="58" width="12" height="4" fill={C.snowMid} />
    <rect x="60" y="58" width="12" height="4" fill={C.snowMid} />
    <rect x="120" y="58" width="12" height="4" fill={C.snowMid} />
    <rect x="148" y="58" width="12" height="4" fill={C.snowMid} />
  </svg>
);

export const ClinicSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="72" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="24" y="156" width="144" height="20" fill={C.stoneDark} />
    
    {/* Walls */}
    <rect x="28" y="64" width="136" height="96" fill={C.wallLight} />
    <rect x="28" y="64" width="68" height="96" fill={C.snow} />
    
    {/* Cross symbol */}
    <rect x="84" y="72" width="24" height="8" fill={C.sunset} />
    <rect x="92" y="64" width="8" height="24" fill={C.sunset} />
    
    {/* Door */}
    <rect x="76" y="108" width="40" height="52" fill={C.wallDark} />
    <rect x="80" y="112" width="32" height="44" fill={C.wall} />
    
    {/* Windows */}
    <rect x="36" y="88" width="28" height="28" fill={C.iceDeep} />
    <rect x="128" y="88" width="28" height="28" fill={C.iceDeep} />
    <rect x="40" y="92" width="20" height="20" fill={C.ice} />
    <rect x="132" y="92" width="20" height="20" fill={C.ice} />
    
    {/* Roof */}
    <polygon points="16,68 96,28 176,68" fill={C.roofSnow} />
    <polygon points="96,28 176,68 96,68" fill={C.snowMid} />
    
    {/* Chimney */}
    <rect x="44" y="36" width="16" height="24" fill={C.stoneDark} />
    
    {/* Snow */}
    <polygon points="20,66 96,30 172,66 96,54" fill={C.snow} />
    <rect x="44" y="34" width="16" height="4" fill={C.snow} />
  </svg>
);

export const ShopSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="160" width="160" height="16" fill={C.stoneDark} />
    
    {/* Main building */}
    <rect x="20" y="68" width="152" height="96" fill={C.wall} />
    <rect x="20" y="68" width="76" height="96" fill={C.wallLight} />
    
    {/* Awning */}
    <polygon points="16,84 96,68 176,84 176,100 96,92 16,100" fill={C.aurora} />
    <polygon points="96,68 176,84 176,100 96,92" fill={C.auroraGreen} />
    
    {/* Store windows */}
    <rect x="28" y="104" width="56" height="56" fill={C.iceDeep} />
    <rect x="32" y="108" width="48" height="48" fill={C.ice} />
    
    {/* Display items */}
    <rect x="40" y="128" width="12" height="20" fill={C.wood} />
    <rect x="56" y="132" width="16" height="16" fill={C.gold} />
    
    <rect x="108" y="104" width="56" height="56" fill={C.iceDeep} />
    <rect x="112" y="108" width="48" height="48" fill={C.ice} />
    
    {/* Door */}
    <rect x="84" y="108" width="24" height="56" fill={C.woodDark} />
    <rect x="88" y="112" width="16" height="48" fill={C.wood} />
    <circle cx="100" cy="136" r="2" fill={C.gold} />
    
    {/* Sign */}
    <rect x="68" y="48" width="56" height="18" fill={C.wood} />
    <text x="96" y="60" fontSize="8" fill={C.snow} textAnchor="middle" fontFamily="serif">GENERAL</text>
    
    {/* Roof */}
    <polygon points="8,72 96,32 184,72" fill={C.roof} />
    <polygon points="96,32 184,72 96,72" fill={C.roofDark} />
    
    {/* Snow */}
    <polygon points="12,70 96,34 180,70 96,58" fill={C.snow} />
  </svg>
);

export const FisherySprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Ice/dock platform */}
    <rect x="8" y="152" width="176" height="24" fill={C.ice} />
    <rect x="8" y="152" width="88" height="24" fill={C.iceDeep} />
    
    {/* Water underneath */}
    <rect x="8" y="168" width="176" height="8" fill={C.iceDark} />
    
    {/* Fishing hole */}
    <ellipse cx="150" cy="160" rx="20" ry="10" fill={C.iceDark} />
    <ellipse cx="150" cy="158" rx="16" ry="7" fill={C.iceDeep} />
    
    {/* Main hut */}
    <rect x="24" y="72" width="120" height="84" fill={C.wood} />
    <rect x="24" y="72" width="60" height="84" fill={C.woodLight} />
    
    {/* Door */}
    <rect x="60" y="104" width="36" height="52" fill={C.woodDark} />
    <rect x="64" y="108" width="28" height="44" fill={C.bark} />
    
    {/* Window */}
    <rect x="104" y="88" width="28" height="24" fill={C.iceDeep} />
    <rect x="108" y="92" width="20" height="16" fill={C.ice} />
    
    {/* Fish drying rack */}
    <rect x="150" y="80" width="4" height="72" fill={C.wood} />
    <rect x="170" y="80" width="4" height="72" fill={C.wood} />
    <rect x="148" y="96" width="28" height="4" fill={C.wood} />
    <ellipse cx="162" cy="108" rx="8" ry="4" fill={C.stoneLight} />
    <ellipse cx="162" cy="120" rx="8" ry="4" fill={C.stone} />
    
    {/* Roof */}
    <polygon points="16,76 84,36 152,76" fill={C.roof} />
    <polygon points="84,36 152,76 84,76" fill={C.roofDark} />
    
    {/* Snow */}
    <polygon points="20,74 84,38 148,74 84,62" fill={C.snow} />
    <rect x="150" y="78" width="4" height="4" fill={C.snowMid} />
    <rect x="170" y="78" width="4" height="4" fill={C.snowMid} />
  </svg>
);

export const WorkshopSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="80" ry="12" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="156" width="160" height="20" fill={C.stoneDark} />
    
    {/* Main building */}
    <rect x="20" y="60" width="152" height="100" fill={C.wall} />
    <rect x="20" y="60" width="76" height="100" fill={C.wallLight} />
    
    {/* Large work door */}
    <rect x="28" y="88" width="60" height="72" fill={C.woodDark} />
    <rect x="32" y="92" width="52" height="64" fill={C.wood} />
    <rect x="56" y="92" width="4" height="64" fill={C.woodDark} />
    
    {/* Window */}
    <rect x="108" y="80" width="48" height="32" fill={C.iceDeep} />
    <rect x="112" y="84" width="40" height="24" fill={C.ice} />
    <rect x="130" y="84" width="4" height="24" fill={C.wood} />
    
    {/* Gear symbol */}
    <circle cx="132" cy="136" r="16" fill={C.stone} />
    <circle cx="132" cy="136" r="10" fill={C.stoneDark} />
    <circle cx="132" cy="136" r="6" fill={C.stoneLight} />
    
    {/* Workbench outside */}
    <rect x="12" y="136" width="8" height="24" fill={C.wood} />
    <rect x="8" y="132" width="16" height="8" fill={C.woodDark} />
    
    {/* Roof */}
    <polygon points="8,64 96,24 184,64" fill={C.roof} />
    <polygon points="96,24 184,64 96,64" fill={C.roofDark} />
    
    {/* Chimney */}
    <rect x="140" y="32" width="20" height="24" fill={C.stoneDark} />
    <rect x="140" y="32" width="10" height="24" fill={C.stone} />
    
    {/* Snow */}
    <polygon points="12,62 96,26 180,62 96,50" fill={C.snow} />
    <rect x="140" y="30" width="20" height="4" fill={C.snowMid} />
  </svg>
);

export const WatchtowerSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="96" cy="180" rx="48" ry="10" fill={C.iceDark} opacity="0.3" />
    
    {/* Base */}
    <rect x="56" y="160" width="80" height="16" fill={C.stoneDark} />
    
    {/* Tower body */}
    <rect x="60" y="56" width="72" height="108" fill={C.stone} />
    <rect x="60" y="56" width="36" height="108" fill={C.stoneLight} />
    
    {/* Windows (arrow slits) */}
    <rect x="72" y="72" width="6" height="16" fill={C.iceDark} />
    <rect x="114" y="72" width="6" height="16" fill={C.iceDark} />
    <rect x="72" y="100" width="6" height="16" fill={C.iceDark} />
    <rect x="114" y="100" width="6" height="16" fill={C.iceDark} />
    <rect x="90" y="84" width="12" height="20" fill={C.iceDark} />
    
    {/* Door */}
    <rect x="84" y="132" width="24" height="32" fill={C.woodDark} />
    <rect x="88" y="136" width="16" height="24" fill={C.wood} />
    
    {/* Upper platform */}
    <rect x="48" y="48" width="96" height="12" fill={C.stone} />
    <rect x="48" y="48" width="48" height="12" fill={C.stoneLight} />
    
    {/* Battlements */}
    <rect x="48" y="36" width="16" height="16" fill={C.stone} />
    <rect x="72" y="36" width="16" height="16" fill={C.stone} />
    <rect x="104" y="36" width="16" height="16" fill={C.stoneDark} />
    <rect x="128" y="36" width="16" height="16" fill={C.stoneDark} />
    
    {/* Flag */}
    <rect x="94" y="8" width="4" height="32" fill={C.wood} />
    <polygon points="98,10 122,18 98,26" fill={C.sunset} />
    
    {/* Snow */}
    <rect x="48" y="34" width="16" height="4" fill={C.snow} />
    <rect x="72" y="34" width="16" height="4" fill={C.snow} />
    <rect x="104" y="34" width="16" height="4" fill={C.snowMid} />
    <rect x="128" y="34" width="16" height="4" fill={C.snowMid} />
    <rect x="92" y="6" width="8" height="4" fill={C.snow} />
  </svg>
);

export const BasicDockSprite = ({ size = BASE * 3 }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" style={{ imageRendering: 'pixelated' }}>
    {/* Diamond water base */}
    <polygon points="96,0 192,96 96,192 0,96" fill="#2d5a7b" />
    
    {/* Darker depth in center */}
    <polygon points="96,24 168,96 96,168 24,96" fill="#1a3d5c" opacity="0.4" />
    
    {/* Wave ripples */}
    <path d="M48,48 Q72,42 96,48 Q120,54 144,48" stroke="#4a90a4" strokeWidth="3" fill="none" opacity="0.6" />
    <path d="M48,144 Q72,138 96,144 Q120,150 144,144" stroke="#4a90a4" strokeWidth="3" fill="none" opacity="0.5" />
    <path d="M24,96 Q24,72 48,72" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.5" />
    <path d="M168,96 Q168,120 144,120" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.4" />
    
    {/* Water shimmer on edges */}
    <ellipse cx="60" cy="36" rx="10" ry="5" fill="#7ec8e3" opacity="0.5" />
    <ellipse cx="132" cy="36" rx="8" ry="4" fill="#7ec8e3" opacity="0.4" />
    <ellipse cx="36" cy="96" rx="6" ry="10" fill="#7ec8e3" opacity="0.4" />
    <ellipse cx="156" cy="96" rx="6" ry="10" fill="#7ec8e3" opacity="0.35" />
    <ellipse cx="60" cy="156" rx="9" ry="4" fill="#7ec8e3" opacity="0.35" />
    <ellipse cx="132" cy="156" rx="7" ry="3" fill="#7ec8e3" opacity="0.3" />
    
    {/* Dock shadow on water */}
    <ellipse cx="96" cy="130" rx="40" ry="15" fill="#1a3d5c" opacity="0.4" />
    
    {/* Wooden dock platform - diamond shaped */}
    <polygon points="96,40 152,96 96,152 40,96" fill={C.woodDark} />
    <polygon points="96,44 148,96 96,148 44,96" fill={C.wood} />
    
    {/* Dock planks - diagonal lines */}
    <line x1="56" y1="80" x2="80" y2="56" stroke={C.woodDark} strokeWidth="3" opacity="0.6" />
    <line x1="68" y1="92" x2="92" y2="68" stroke={C.woodDark} strokeWidth="3" opacity="0.6" />
    <line x1="80" y1="104" x2="104" y2="80" stroke={C.woodDark} strokeWidth="3" opacity="0.6" />
    <line x1="92" y1="116" x2="116" y2="92" stroke={C.woodDark} strokeWidth="3" opacity="0.6" />
    <line x1="104" y1="128" x2="128" y2="104" stroke={C.woodDark} strokeWidth="3" opacity="0.6" />
    <line x1="116" y1="140" x2="140" y2="116" stroke={C.woodDark} strokeWidth="3" opacity="0.6" />
    
    {/* Dock posts at corners */}
    <ellipse cx="96" cy="152" rx="8" ry="4" fill={C.bark} />
    <rect x="92" y="148" width="8" height="12" fill={C.bark} />
    <rect x="94" y="148" width="3" height="12" fill={C.wood} opacity="0.5" />
    
    <ellipse cx="152" cy="96" rx="4" ry="8" fill={C.bark} />
    <rect x="148" y="92" width="12" height="8" fill={C.bark} />
    
    <ellipse cx="40" cy="96" rx="4" ry="8" fill={C.bark} />
    <rect x="32" y="92" width="12" height="8" fill={C.bark} />
    
    {/* Mooring posts on dock */}
    <rect x="72" y="60" width="6" height="16" fill={C.bark} />
    <rect x="74" y="60" width="2" height="16" fill={C.wood} />
    <ellipse cx="75" cy="60" rx="5" ry="3" fill={C.woodDark} />
    
    <rect x="114" y="100" width="6" height="16" fill={C.bark} />
    <rect x="116" y="100" width="2" height="16" fill={C.wood} />
    <ellipse cx="117" cy="100" rx="5" ry="3" fill={C.woodDark} />
    
    {/* Rope coil */}
    <ellipse cx="80" cy="96" rx="8" ry="5" fill={C.wallDark} />
    <ellipse cx="80" cy="94" rx="6" ry="3" fill={C.wall} />
    <ellipse cx="80" cy="94" rx="3" ry="1.5" fill={C.woodDark} />
    
    {/* Crate on dock */}
    <polygon points="104,72 120,80 112,92 96,84" fill={C.woodDark} />
    <polygon points="104,72 112,80 112,92 104,84" fill={C.wood} />
    <line x1="108" y1="76" x2="108" y2="88" stroke={C.woodDark} strokeWidth="2" opacity="0.5" />
    
    {/* Lantern at top */}
    <rect x="94" y="44" width="4" height="12" fill={C.stoneDark} />
    <rect x="91" y="40" width="10" height="6" fill={C.stone} />
    <rect x="93" y="42" width="6" height="3" fill={C.warmLight} opacity="0.8" />
    <ellipse cx="96" cy="36" rx="6" ry="4" fill={C.glow} opacity="0.3" />
    
    {/* Water highlights */}
    <circle cx="72" cy="24" r="2" fill="#a8d8ea" opacity="0.7" />
    <circle cx="120" cy="24" r="1.5" fill="#a8d8ea" opacity="0.6" />
    <circle cx="24" cy="96" r="2" fill="#a8d8ea" opacity="0.5" />
    <circle cx="168" cy="96" r="2" fill="#a8d8ea" opacity="0.5" />
    <circle cx="72" cy="168" r="1.5" fill="#a8d8ea" opacity="0.4" />
    <circle cx="120" cy="168" r="1.5" fill="#a8d8ea" opacity="0.4" />
  </svg>
);

// ============================================
// 4×4 BUILDINGS (256×256)
// ============================================

export const TownhallSprite = ({ size = BASE * 4 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="128" cy="244" rx="110" ry="14" fill={C.iceDark} opacity="0.3" />
    
    {/* Steps */}
    <rect x="16" y="220" width="224" height="20" fill={C.stoneDark} />
    <rect x="32" y="212" width="192" height="12" fill={C.stone} />
    <rect x="48" y="204" width="160" height="12" fill={C.stoneLight} />
    
    {/* Main building */}
    <rect x="32" y="72" width="192" height="136" fill={C.stoneLight} />
    <rect x="32" y="72" width="96" height="136" fill={C.snow} />
    
    {/* Central section */}
    <rect x="88" y="88" width="80" height="120" fill={C.wall} />
    <rect x="88" y="88" width="40" height="120" fill={C.wallLight} />
    
    {/* Grand door */}
    <rect x="100" y="132" width="56" height="76" fill={C.woodDark} />
    <rect x="104" y="136" width="48" height="68" fill={C.wood} />
    <rect x="126" y="136" width="4" height="68" fill={C.woodDark} />
    <circle cx="118" cy="170" r="4" fill={C.gold} />
    <circle cx="138" cy="170" r="4" fill={C.gold} />
    
    {/* Side windows */}
    <rect x="44" y="100" width="32" height="40" fill={C.iceDeep} />
    <rect x="180" y="100" width="32" height="40" fill={C.iceDeep} />
    <rect x="48" y="104" width="24" height="32" fill={C.ice} />
    <rect x="184" y="104" width="24" height="32" fill={C.ice} />
    
    <rect x="44" y="152" width="32" height="40" fill={C.iceDeep} />
    <rect x="180" y="152" width="32" height="40" fill={C.iceDeep} />
    <rect x="48" y="156" width="24" height="32" fill={C.ice} />
    <rect x="184" y="156" width="24" height="32" fill={C.ice} />
    
    {/* Upper window */}
    <rect x="108" y="96" width="40" height="28" fill={C.iceDeep} />
    <rect x="112" y="100" width="32" height="20" fill={C.ice} />
    
    {/* Columns */}
    <rect x="36" y="80" width="16" height="128" fill={C.stone} />
    <rect x="204" y="80" width="16" height="128" fill={C.stoneDark} />
    
    {/* Pediment */}
    <polygon points="16,76 128,28 240,76" fill={C.stoneLight} />
    <polygon points="128,28 240,76 128,76" fill={C.stone} />
    
    {/* Clock */}
    <circle cx="128" cy="52" r="16" fill={C.snow} />
    <circle cx="128" cy="52" r="12" fill={C.wall} />
    <line x1="128" y1="52" x2="128" y2="44" stroke={C.woodDark} strokeWidth="2" />
    <line x1="128" y1="52" x2="136" y2="52" stroke={C.woodDark} strokeWidth="2" />
    
    {/* Bell tower */}
    <rect x="112" y="8" width="32" height="24" fill={C.stone} />
    <rect x="120" y="12" width="16" height="16" fill={C.iceDark} />
    <ellipse cx="128" cy="18" rx="6" ry="8" fill={C.gold} />
    
    {/* Snow */}
    <polygon points="20,74 128,30 236,74 128,60" fill={C.snow} />
    <rect x="112" y="6" width="32" height="4" fill={C.snowMid} />
  </svg>
);

export const InnSprite = ({ size = BASE * 4 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="128" cy="244" rx="110" ry="14" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="216" width="224" height="24" fill={C.stoneDark} />
    
    {/* Main building */}
    <rect x="20" y="72" width="216" height="148" fill={C.wall} />
    <rect x="20" y="72" width="108" height="148" fill={C.wallLight} />
    
    {/* Ground floor - windows with warm glow */}
    <rect x="32" y="140" width="48" height="40" fill={C.iceDeep} />
    <rect x="36" y="144" width="40" height="32" fill={C.warmLight} opacity="0.5" />
    <rect x="54" y="144" width="4" height="32" fill={C.wood} />
    
    <rect x="176" y="140" width="48" height="40" fill={C.iceDeep} />
    <rect x="180" y="144" width="40" height="32" fill={C.warmLight} opacity="0.5" />
    <rect x="198" y="144" width="4" height="32" fill={C.wood} />
    
    {/* Grand entrance */}
    <rect x="92" y="128" width="72" height="92" fill={C.woodDark} />
    <rect x="96" y="132" width="64" height="84" fill={C.wood} />
    <rect x="126" y="132" width="4" height="84" fill={C.woodDark} />
    <rect x="92" y="120" width="72" height="12" fill={C.wood} />
    <text x="128" y="130" fontSize="10" fill={C.snow} textAnchor="middle" fontFamily="serif">INN</text>
    <circle cx="114" cy="174" r="4" fill={C.gold} />
    <circle cx="142" cy="174" r="4" fill={C.gold} />
    
    {/* Second floor windows */}
    <rect x="32" y="84" width="36" height="32" fill={C.iceDeep} />
    <rect x="80" y="84" width="36" height="32" fill={C.iceDeep} />
    <rect x="140" y="84" width="36" height="32" fill={C.iceDeep} />
    <rect x="188" y="84" width="36" height="32" fill={C.iceDeep} />
    
    <rect x="36" y="88" width="28" height="24" fill={C.warmLight} opacity="0.4" />
    <rect x="84" y="88" width="28" height="24" fill={C.warmLight} opacity="0.3" />
    <rect x="144" y="88" width="28" height="24" fill={C.warmLight} opacity="0.4" />
    <rect x="192" y="88" width="28" height="24" fill={C.warmLight} opacity="0.3" />
    
    {/* Roof */}
    <polygon points="8,76 128,24 248,76" fill={C.roof} />
    <polygon points="128,24 248,76 128,76" fill={C.roofDark} />
    
    {/* Dormer windows */}
    <rect x="56" y="48" width="32" height="28" fill={C.wall} />
    <rect x="60" y="52" width="24" height="20" fill={C.ice} />
    <polygon points="56,48 72,36 88,48" fill={C.roof} />
    
    <rect x="168" y="48" width="32" height="28" fill={C.wall} />
    <rect x="172" y="52" width="24" height="20" fill={C.warmLight} opacity="0.3" />
    <polygon points="168,48 184,36 200,48" fill={C.roofDark} />
    
    {/* Chimneys */}
    <rect x="40" y="32" width="20" height="28" fill={C.stoneDark} />
    <rect x="196" y="32" width="20" height="28" fill={C.stoneDark} />
    <ellipse cx="50" cy="26" rx="4" ry="6" fill={C.snowMid} opacity="0.4" />
    <ellipse cx="206" cy="26" rx="4" ry="6" fill={C.snowMid} opacity="0.5" />
    
    {/* Snow */}
    <polygon points="12,74 128,26 244,74 128,58" fill={C.snow} />
    <polygon points="56,46 72,38 88,46" fill={C.snow} />
    <polygon points="168,46 184,38 200,46" fill={C.snowMid} />
  </svg>
);

export const WarehouseSprite = ({ size = BASE * 4 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" style={{ imageRendering: 'pixelated' }}>
    {/* Shadow */}
    <ellipse cx="128" cy="244" rx="110" ry="14" fill={C.iceDark} opacity="0.3" />
    
    {/* Foundation */}
    <rect x="16" y="212" width="224" height="28" fill={C.stoneDark} />
    
    {/* Main building */}
    <rect x="20" y="80" width="216" height="136" fill={C.wood} />
    <rect x="20" y="80" width="108" height="136" fill={C.woodLight} />
    
    {/* Horizontal planks */}
    {[88, 104, 120, 136, 152, 168, 184, 200].map(y => (
      <rect key={y} x="20" y={y} width="216" height="2" fill={C.woodDark} />
    ))}
    
    {/* Large cargo doors */}
    <rect x="36" y="120" width="72" height="96" fill={C.woodDark} />
    <rect x="40" y="124" width="64" height="88" fill={C.bark} />
    <rect x="70" y="124" width="4" height="88" fill={C.woodDark} />
    <circle cx="60" cy="168" r="5" fill={C.stone} />
    <circle cx="84" cy="168" r="5" fill={C.stone} />
    
    <rect x="148" y="120" width="72" height="96" fill={C.woodDark} />
    <rect x="152" y="124" width="64" height="88" fill={C.bark} />
    <rect x="182" y="124" width="4" height="88" fill={C.woodDark} />
    <circle cx="172" cy="168" r="5" fill={C.stoneDark} />
    <circle cx="196" cy="168" r="5" fill={C.stoneDark} />
    
    {/* Upper windows/vents */}
    <rect x="48" y="88" width="28" height="20" fill={C.iceDark} />
    <rect x="180" y="88" width="28" height="20" fill={C.iceDark} />
    
    {/* Crates outside */}
    <rect x="120" y="188" width="16" height="28" fill={C.wood} />
    <rect x="120" y="188" width="8" height="28" fill={C.woodLight} />
    
    {/* Roof */}
    <polygon points="8,84 128,32 248,84" fill={C.roof} />
    <polygon points="128,32 248,84 128,84" fill={C.roofDark} />
    
    {/* Snow on roof */}
    <polygon points="12,82 128,34 244,82 128,66" fill={C.snow} />
    <polygon points="128,34 244,82 128,66" fill={C.snowMid} />
    
    {/* Snow on crates */}
    <rect x="120" y="186" width="16" height="4" fill={C.snowMid} />
  </svg>
);

export const CathedralSprite = ({ size = BASE * 4 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" style={{ imageRendering: 'pixelated' }}>
    {/* Glow */}
    <ellipse cx="128" cy="140" rx="80" ry="60" fill={C.ice} opacity="0.15" />
    
    {/* Shadow */}
    <ellipse cx="128" cy="244" rx="100" ry="14" fill={C.iceDark} opacity="0.3" />
    
    {/* Steps */}
    <rect x="20" y="220" width="216" height="20" fill={C.stoneDark} />
    <rect x="40" y="212" width="176" height="12" fill={C.stone} />
    
    {/* Main building */}
    <rect x="44" y="80" width="168" height="136" fill={C.ice} />
    <rect x="44" y="80" width="84" height="136" fill={C.snow} />
    
    {/* Rose window */}
    <circle cx="128" cy="116" r="28" fill={C.iceDeep} />
    <circle cx="128" cy="116" r="24" fill={C.ice} />
    <circle cx="128" cy="116" r="12" fill={C.lifeGlow} />
    {/* Spokes */}
    <line x1="128" y1="92" x2="128" y2="140" stroke={C.stone} strokeWidth="2" />
    <line x1="104" y1="116" x2="152" y2="116" stroke={C.stone} strokeWidth="2" />
    <line x1="110" y1="98" x2="146" y2="134" stroke={C.stone} strokeWidth="2" />
    <line x1="146" y1="98" x2="110" y2="134" stroke={C.stone} strokeWidth="2" />
    
    {/* Grand door */}
    <rect x="100" y="152" width="56" height="64" fill={C.woodDark} />
    <rect x="104" y="156" width="48" height="56" fill={C.wood} />
    <rect x="126" y="156" width="4" height="56" fill={C.woodDark} />
    {/* Arch */}
    <path d="M100,152 Q128,136 156,152" fill={C.woodDark} />
    
    {/* Side windows */}
    <rect x="52" y="140" width="24" height="48" fill={C.iceDeep} />
    <rect x="56" y="144" width="16" height="40" fill={C.ice} />
    <rect x="180" y="140" width="24" height="48" fill={C.iceDeep} />
    <rect x="184" y="144" width="16" height="40" fill={C.ice} />
    
    {/* Spires */}
    <rect x="48" y="48" width="24" height="40" fill={C.stone} />
    <polygon points="60,48 72,16 48,48" fill={C.ice} />
    <polygon points="60,16 66,48 60,48" fill={C.iceDeep} />
    
    <rect x="184" y="48" width="24" height="40" fill={C.stoneDark} />
    <polygon points="196,48 208,16 184,48" fill={C.ice} />
    <polygon points="196,16 202,48 196,48" fill={C.iceDeep} />
    
    {/* Central spire */}
    <rect x="112" y="40" width="32" height="44" fill={C.stone} />
    <polygon points="128,40 148,8 108,40" fill={C.ice} />
    <polygon points="128,8 140,40 128,40" fill={C.iceDeep} />
    
    {/* Cross on top */}
    <rect x="126" y="-4" width="4" height="16" fill={C.gold} />
    <rect x="120" y="0" width="16" height="4" fill={C.gold} />
    
    {/* Snow */}
    <polygon points="60,46 72,18 48,46" fill={C.snow} />
    <polygon points="196,46 208,18 184,46" fill={C.snowMid} />
    <polygon points="128,38 148,10 108,38 128,30" fill={C.snow} />
    <rect x="44" y="78" width="168" height="4" fill={C.snowMid} />
  </svg>
);

export const AstralLakeSprite = ({ size = BASE * 4 }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" style={{ imageRendering: 'pixelated' }}>
    {/* Diamond water base */}
    <polygon points="128,0 256,128 128,256 0,128" fill="#2d5a7b" />
    
    {/* Darker depth ring */}
    <polygon points="128,32 224,128 128,224 32,128" fill="#1a3d5c" opacity="0.5" />
    
    {/* Inner mystical lake - diamond shaped */}
    <polygon points="128,48 208,128 128,208 48,128" fill="#152d44" />
    
    {/* Astral glow effect - soft purple/teal diamonds */}
    <polygon points="128,56 200,128 128,200 56,128" fill={C.lifePurple} opacity="0.15" />
    <polygon points="128,72 184,128 128,184 72,128" fill={C.aurora} opacity="0.12" />
    
    {/* Mystical center - brightest point */}
    <polygon points="128,88 168,128 128,168 88,128" fill={C.lifeGlow} opacity="0.25" />
    <polygon points="128,100 156,128 128,156 100,128" fill={C.lifePurple} opacity="0.35" />
    <polygon points="128,112 144,128 128,144 112,128" fill="#e8d4f8" opacity="0.5" />
    <circle cx="128" cy="128" r="6" fill="white" opacity="0.8" />
    <circle cx="128" cy="128" r="3" fill="#e8d4f8" opacity="0.9" />
    
    {/* Floating stars/sparkles in the lake */}
    <circle cx="104" cy="104" r="2.5" fill="#e8d4f8" opacity="0.9" />
    <circle cx="152" cy="100" r="2" fill={C.aurora} opacity="0.8" />
    <circle cx="96" cy="148" r="2" fill="#e8d4f8" opacity="0.7" />
    <circle cx="160" cy="152" r="2.5" fill={C.lifePurple} opacity="0.8" />
    <circle cx="128" cy="76" r="1.5" fill="white" opacity="0.9" />
    <circle cx="128" cy="180" r="1.5" fill="white" opacity="0.7" />
    <circle cx="76" cy="128" r="2" fill={C.aurora} opacity="0.6" />
    <circle cx="180" cy="128" r="1.5" fill="#e8d4f8" opacity="0.7" />
    
    {/* Additional sparkles */}
    <circle cx="112" cy="88" r="1" fill="white" opacity="0.8" />
    <circle cx="144" cy="168" r="1" fill="white" opacity="0.6" />
    <circle cx="88" cy="112" r="1" fill={C.aurora} opacity="0.7" />
    <circle cx="168" cy="144" r="1" fill={C.lifePurple} opacity="0.7" />
    
    {/* Concentric ripple diamonds */}
    <polygon points="128,80 176,128 128,176 80,128" stroke={C.aurora} strokeWidth="1.5" fill="none" opacity="0.3" />
    <polygon points="128,64 192,128 128,192 64,128" stroke={C.lifePurple} strokeWidth="1.5" fill="none" opacity="0.25" />
    <polygon points="128,48 208,128 128,208 48,128" stroke={C.aurora} strokeWidth="1" fill="none" opacity="0.2" />
    
    {/* Wave ripples on outer water */}
    <path d="M64,64 Q96,56 128,64 Q160,72 192,64" stroke="#4a90a4" strokeWidth="3" fill="none" opacity="0.5" />
    <path d="M64,192 Q96,184 128,192 Q160,200 192,192" stroke="#4a90a4" strokeWidth="3" fill="none" opacity="0.4" />
    <path d="M32,128 Q32,96 64,96" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.5" />
    <path d="M224,128 Q224,160 192,160" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.4" />
    
    {/* Water shimmer on diamond edges */}
    <ellipse cx="80" cy="48" rx="12" ry="6" fill="#7ec8e3" opacity="0.5" />
    <ellipse cx="176" cy="48" rx="10" ry="5" fill="#7ec8e3" opacity="0.4" />
    <ellipse cx="48" cy="128" rx="6" ry="12" fill="#7ec8e3" opacity="0.4" />
    <ellipse cx="208" cy="128" rx="6" ry="12" fill="#7ec8e3" opacity="0.35" />
    <ellipse cx="80" cy="208" rx="11" ry="5" fill="#7ec8e3" opacity="0.35" />
    <ellipse cx="176" cy="208" rx="9" ry="4" fill="#7ec8e3" opacity="0.3" />
    
    {/* Water highlights at diamond points */}
    <circle cx="128" cy="16" r="3" fill="#a8d8ea" opacity="0.7" />
    <circle cx="240" cy="128" r="2.5" fill="#a8d8ea" opacity="0.5" />
    <circle cx="16" cy="128" r="2.5" fill="#a8d8ea" opacity="0.5" />
    <circle cx="128" cy="240" r="2" fill="#a8d8ea" opacity="0.4" />
    
    {/* Small mystical stones at cardinal points */}
    <ellipse cx="40" cy="128" rx="5" ry="7" fill={C.stoneDark} />
    <ellipse cx="40" cy="126" rx="3" ry="5" fill={C.stone} />
    <ellipse cx="216" cy="128" rx="5" ry="7" fill={C.stoneDark} />
    <ellipse cx="216" cy="126" rx="3" ry="5" fill={C.stone} />
    <ellipse cx="128" cy="40" rx="6" ry="4" fill={C.stoneDark} />
    <ellipse cx="128" cy="39" rx="4" ry="2.5" fill={C.stone} />
    <ellipse cx="128" cy="216" rx="6" ry="4" fill={C.stoneDark} />
    <ellipse cx="128" cy="215" rx="4" ry="2.5" fill={C.stone} />
  </svg>
);

// ============================================
// 5×5 SPECIAL (320×320)
// ============================================

export const TreeOfLifeSprite = ({ size = BASE * 5 }) => (
  <svg width={size} height={size} viewBox="0 0 320 320" style={{ imageRendering: 'pixelated' }}>
    {/* Magical glow */}
    <ellipse cx="160" cy="180" rx="140" ry="100" fill={C.lifeGlow} opacity="0.2" />
    <ellipse cx="160" cy="160" rx="100" ry="80" fill={C.lifeGreen} opacity="0.15" />
    
    {/* Shadow */}
    <ellipse cx="160" cy="300" rx="100" ry="20" fill={C.iceDark} opacity="0.3" />
    
    {/* Base/roots */}
    <ellipse cx="160" cy="280" rx="80" ry="20" fill={C.bark} />
    <ellipse cx="160" cy="276" rx="72" ry="16" fill={C.wood} />
    
    {/* Visible roots */}
    <path d="M100,270 Q80,280 60,280" stroke={C.bark} strokeWidth="12" fill="none" />
    <path d="M220,270 Q240,280 260,280" stroke={C.bark} strokeWidth="12" fill="none" />
    <path d="M130,276 Q100,300 80,296" stroke={C.bark} strokeWidth="8" fill="none" />
    <path d="M190,276 Q220,300 240,296" stroke={C.bark} strokeWidth="8" fill="none" />
    
    {/* Trunk */}
    <rect x="136" y="160" width="48" height="120" fill={C.bark} />
    <rect x="140" y="160" width="20" height="120" fill={C.wood} />
    
    {/* Main branches */}
    <path d="M160,160 Q100,120 60,80" stroke={C.bark} strokeWidth="20" fill="none" />
    <path d="M160,160 Q220,120 260,80" stroke={C.bark} strokeWidth="20" fill="none" />
    <path d="M160,140 Q120,100 80,60" stroke={C.bark} strokeWidth="16" fill="none" />
    <path d="M160,140 Q200,100 240,60" stroke={C.bark} strokeWidth="16" fill="none" />
    <path d="M160,120 Q160,80 160,40" stroke={C.bark} strokeWidth="14" fill="none" />
    
    {/* Magical foliage - layered crystals and leaves */}
    <ellipse cx="60" cy="72" rx="36" ry="28" fill={C.lifeGreen} />
    <ellipse cx="260" cy="72" rx="36" ry="28" fill={C.lifeGreen} />
    <ellipse cx="80" cy="52" rx="32" ry="24" fill={C.lifeGreen} />
    <ellipse cx="240" cy="52" rx="32" ry="24" fill={C.lifeGreen} />
    <ellipse cx="160" cy="36" rx="48" ry="32" fill={C.lifeGreen} />
    <ellipse cx="120" cy="60" rx="40" ry="28" fill={C.lifeGreen} />
    <ellipse cx="200" cy="60" rx="40" ry="28" fill={C.lifeGreen} />
    <ellipse cx="160" cy="72" rx="56" ry="36" fill={C.lifeGreen} />
    
    {/* Snow on foliage */}
    <ellipse cx="60" cy="64" rx="28" ry="12" fill={C.snow} />
    <ellipse cx="260" cy="64" rx="28" ry="12" fill={C.snowMid} />
    <ellipse cx="160" cy="28" rx="36" ry="14" fill={C.snow} />
    <ellipse cx="120" cy="52" rx="28" ry="10" fill={C.snowMid} />
    <ellipse cx="200" cy="52" rx="28" ry="10" fill={C.snowMid} />
    
    {/* Magical crystals in tree */}
    <polygon points="160,60 172,84 160,100 148,84" fill={C.ice} opacity="0.8" />
    <polygon points="160,60 172,84 160,84" fill={C.iceDeep} opacity="0.8" />
    
    <polygon points="100,80 108,92 100,100 92,92" fill={C.lifePurple} opacity="0.8" />
    <polygon points="220,80 228,92 220,100 212,92" fill={C.lifePurple} opacity="0.8" />
    
    {/* Glowing orbs */}
    <circle cx="160" cy="80" r="8" fill={C.lifeGlow} />
    <circle cx="160" cy="80" r="5" fill={C.snow} />
    <circle cx="80" cy="100" r="6" fill={C.lifeGlow} opacity="0.8" />
    <circle cx="240" cy="100" r="6" fill={C.lifeGlow} opacity="0.8" />
    <circle cx="120" cy="120" r="5" fill={C.lifeGlow} opacity="0.6" />
    <circle cx="200" cy="120" r="5" fill={C.lifeGlow} opacity="0.6" />
    
    {/* Sparkles */}
    <circle cx="140" cy="40" r="2" fill={C.snow} />
    <circle cx="180" cy="50" r="2" fill={C.snow} />
    <circle cx="70" cy="90" r="2" fill={C.snow} />
    <circle cx="250" cy="85" r="2" fill={C.snow} />
    <circle cx="160" cy="20" r="3" fill={C.gold} />
  </svg>
);

// ============================================
// SPRITE MAP - Export all sprites by ID
// ============================================

export const SPRITES = {
  // 1×1 Decorations
  tree: TreeSprite,
  flower: FlowerSprite,
  shrub: ShrubSprite,
  pathway: PathwaySprite,
  dirtpath: DirtPathSprite,
  fence: FenceSprite,
  water: WaterSprite,
  streetlight: StreetlightSprite,
  
  // 2×2 Buildings
  shed: ShedSprite,
  outpost: OutpostSprite,
  well: WellSprite,
  stable: StableSprite,
  shrine: ShrineSprite,
  
  // 3×3 Buildings
  cabin: CabinSprite,
  bakery: BakerySprite,
  smithy: SmithySprite,
  tavern: TavernSprite,
  library: LibrarySprite,
  clinic: ClinicSprite,
  shop: ShopSprite,
  fishery: FisherySprite,
  workshop: WorkshopSprite,
  watchtower: WatchtowerSprite,
  basicdock: BasicDockSprite,
  
  // 4×4 Buildings
  townhall: TownhallSprite,
  inn: InnSprite,
  warehouse: WarehouseSprite,
  cathedral: CathedralSprite,
  astrallake: AstralLakeSprite,
  
  // 5×5 Special
  treeoflife: TreeOfLifeSprite,
};

// Get sprite component by ID
export const getSprite = (id) => SPRITES[id] || null;

