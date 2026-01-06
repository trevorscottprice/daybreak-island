import React, { useState, useRef, useCallback, useEffect } from 'react';
import { getSprite } from '../sprites';
import { getAccessory } from '../data/accessories';
import './IslandGrid.css';

const GRID_SIZE = 62;
const TILE_SIZE = 64;

export function IslandGrid({
  placedItems,
  selectedItems,
  setSelectedItems,
  canPlace,
  placeItem,
  removeItem,
  moveItem,
  getItemAt,
  draggingAccessory,
  hasTreeOfLife,
}) {
  const containerRef = useRef(null);
  const [zoom, setZoom] = useState(0.25);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [ghostPosition, setGhostPosition] = useState(null);
  
  // State for dragging placed items
  const [draggingPlacedItem, setDraggingPlacedItem] = useState(null);
  const [dragStartPos, setDragStartPos] = useState(null);
  const [isDraggingItem, setIsDraggingItem] = useState(false);
  const [isDuplicating, setIsDuplicating] = useState(false);
  const DRAG_THRESHOLD = 5; // pixels before drag starts
  
  // Convert screen coordinates to grid coordinates
  const screenToGrid = useCallback((screenX, screenY) => {
    const container = containerRef.current;
    if (!container) return null;
    
    const rect = container.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Account for pan and zoom
    const worldX = (screenX - rect.left - centerX - pan.x) / zoom;
    const worldY = (screenY - rect.top - centerY - pan.y) / zoom;
    
    // Diamond grid transformation (45° rotation)
    // The grid is rotated, so we need to convert from rotated space to grid space
    const rotatedX = worldX / TILE_SIZE;
    const rotatedY = worldY / TILE_SIZE;
    
    // Inverse rotation transformation
    const gridX = Math.floor((rotatedX + rotatedY) / Math.SQRT2 + GRID_SIZE / 2);
    const gridY = Math.floor((rotatedY - rotatedX) / Math.SQRT2 + GRID_SIZE / 2);
    
    return { x: gridX, y: gridY };
  }, [pan, zoom]);
  
  // Handle mouse wheel for zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(prev => {
      const newZoom = Math.max(0.1, Math.min(2, prev * delta));
      // Re-clamp pan with new zoom level
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        const gridExtent = GRID_SIZE * TILE_SIZE * Math.SQRT2 / 2;
        const islandScreenSize = gridExtent * newZoom;
        const maxPanX = islandScreenSize + rect.width * 0.3;
        const maxPanY = islandScreenSize + rect.height * 0.3;
        setPan(currentPan => ({
          x: Math.max(-maxPanX, Math.min(maxPanX, currentPan.x)),
          y: Math.max(-maxPanY, Math.min(maxPanY, currentPan.y)),
        }));
      }
      return newZoom;
    });
  }, []);
  
  // Handle panning and potential item drag
  const handleMouseDown = useCallback((e) => {
    if (e.button === 1) {
      // Middle mouse for panning
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      e.preventDefault();
    } else if (e.button === 0 && !draggingAccessory) {
      // Left click - check if clicking on a placed item's hit area first
      const clickedElement = e.target;
      const itemId = clickedElement.getAttribute?.('data-item-id');
      
      let item = null;
      if (itemId) {
        // Direct hit on item's hit area - find the item by ID
        item = Object.values(placedItems).find(i => i.id === itemId);
      } else {
        // Fallback to coordinate-based detection
        const gridPos = screenToGrid(e.clientX, e.clientY);
        if (gridPos) {
          item = getItemAt(gridPos.x, gridPos.y);
        }
      }
      
      if (item) {
        // Store the item and start position for potential drag
        setDraggingPlacedItem(item);
        setDragStartPos({ x: e.clientX, y: e.clientY });
        setIsDraggingItem(false);
        // Shift+click = duplicate mode
        setIsDuplicating(e.shiftKey);
        e.preventDefault();
      } else {
        // Clicking on empty space - set up for panning
        setIsPanning(true);
        setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        e.preventDefault();
      }
    }
  }, [pan, draggingAccessory, screenToGrid, getItemAt, placedItems]);
  
  // Clamp pan values to keep the island visible
  const clampPan = useCallback((newPan) => {
    const container = containerRef.current;
    if (!container) return newPan;
    
    const rect = container.getBoundingClientRect();
    // Calculate the island's extent in screen pixels at current zoom
    const gridExtent = GRID_SIZE * TILE_SIZE * Math.SQRT2 / 2;
    const islandScreenSize = gridExtent * zoom;
    
    // Allow panning until only 20% of the island remains visible
    const maxPanX = islandScreenSize + rect.width * 0.3;
    const maxPanY = islandScreenSize + rect.height * 0.3;
    
    return {
      x: Math.max(-maxPanX, Math.min(maxPanX, newPan.x)),
      y: Math.max(-maxPanY, Math.min(maxPanY, newPan.y)),
    };
  }, [zoom]);
  
  const handleMouseMove = useCallback((e) => {
    if (isPanning) {
      const newPan = {
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      };
      setPan(clampPan(newPan));
    } else if (draggingAccessory) {
      const gridPos = screenToGrid(e.clientX, e.clientY);
      if (gridPos) {
        setGhostPosition(gridPos);
      }
    } else if (draggingPlacedItem && dragStartPos) {
      // Check if we've moved past the drag threshold
      const dx = e.clientX - dragStartPos.x;
      const dy = e.clientY - dragStartPos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > DRAG_THRESHOLD) {
        setIsDraggingItem(true);
      }
      
      if (isDraggingItem || distance > DRAG_THRESHOLD) {
        const gridPos = screenToGrid(e.clientX, e.clientY);
        if (gridPos) {
          setGhostPosition(gridPos);
        }
      }
    }
  }, [isPanning, panStart, draggingAccessory, draggingPlacedItem, dragStartPos, isDraggingItem, screenToGrid, clampPan]);
  
  const handleMouseUp = useCallback((e) => {
    setIsPanning(false);
    
    // Handle end of placed item drag
    if (draggingPlacedItem) {
      if (isDraggingItem && ghostPosition) {
        const adjustedX = ghostPosition.x - Math.floor(draggingPlacedItem.size / 2);
        const adjustedY = ghostPosition.y - Math.floor(draggingPlacedItem.size / 2);
        
        if (isDuplicating) {
          // Create a duplicate at the new position
          const accessory = getAccessory(draggingPlacedItem.accessoryId);
          if (accessory) {
            placeItem(adjustedX, adjustedY, accessory);
          }
        } else {
          // Move the original item
          moveItem(draggingPlacedItem.id, adjustedX, adjustedY);
        }
      } else if (!isDraggingItem) {
        // It was a click, not a drag - handle selection
        const itemId = draggingPlacedItem.id;
        
        if (e.shiftKey) {
          // Shift+click: toggle item in selection (multi-select)
          setSelectedItems(prev => {
            const next = new Set(prev);
            if (next.has(itemId)) {
              next.delete(itemId);
            } else {
              next.add(itemId);
            }
            return next;
          });
        } else {
          // Regular click: select only this item (clear others)
          setSelectedItems(prev => {
            // If this item is the only one selected, deselect it
            if (prev.size === 1 && prev.has(itemId)) {
              return new Set();
            }
            // Otherwise, select only this item
            return new Set([itemId]);
          });
        }
      }
      
      setDraggingPlacedItem(null);
      setDragStartPos(null);
      setIsDraggingItem(false);
      setIsDuplicating(false);
      setGhostPosition(null);
    }
  }, [draggingPlacedItem, isDraggingItem, isDuplicating, ghostPosition, moveItem, placeItem, setSelectedItems]);
  
  // Handle click on grid (for empty space clicks and right-click removal)
  const handleGridClick = useCallback((e) => {
    if (isPanning) return;
    
    const gridPos = screenToGrid(e.clientX, e.clientY);
    if (!gridPos) return;
    
    const item = getItemAt(gridPos.x, gridPos.y);
    
    if (e.button === 2) {
      // Right click - remove item
      if (item) {
        removeItem(item.id);
      }
      return;
    }
    
    // Left click on empty space - deselect all (unless shift is held)
    if (!item && !e.shiftKey) {
      setSelectedItems(new Set());
    }
    // Note: Item selection is now handled in handleMouseUp for proper drag detection
  }, [isPanning, screenToGrid, getItemAt, removeItem, setSelectedItems]);
  
  // Handle drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    
    if (!draggingAccessory) return;
    
    const gridPos = screenToGrid(e.clientX, e.clientY);
    if (!gridPos) return;
    
    const accessory = getAccessory(draggingAccessory);
    if (accessory) {
      // Adjust position to center multi-tile buildings
      const adjustedX = gridPos.x - Math.floor(accessory.size / 2);
      const adjustedY = gridPos.y - Math.floor(accessory.size / 2);
      placeItem(adjustedX, adjustedY, accessory);
    }
    
    setGhostPosition(null);
  }, [draggingAccessory, screenToGrid, placeItem]);
  
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    if (draggingAccessory) {
      const gridPos = screenToGrid(e.clientX, e.clientY);
      if (gridPos) {
        setGhostPosition(gridPos);
      }
    }
  }, [draggingAccessory, screenToGrid]);
  
  const handleDragLeave = useCallback(() => {
    setGhostPosition(null);
  }, []);
  
  // Prevent context menu
  const handleContextMenu = useCallback((e) => {
    e.preventDefault();
  }, []);
  
  // Attach wheel listener with passive: false
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, [handleWheel]);
  
  // Grid to screen position (for placing sprites)
  const gridToScreen = (gridX, gridY) => {
    // Centered diamond transformation
    const centeredX = gridX - GRID_SIZE / 2;
    const centeredY = gridY - GRID_SIZE / 2;
    
    // Rotate 45 degrees
    const screenX = (centeredX - centeredY) * TILE_SIZE * Math.SQRT2 / 2;
    const screenY = (centeredX + centeredY) * TILE_SIZE * Math.SQRT2 / 2;
    
    return { x: screenX, y: screenY };
  };
  
  // Render grid lines
  const renderGridLines = () => {
    const lines = [];
    
    for (let i = 0; i <= GRID_SIZE; i++) {
      // Horizontal lines (in rotated space)
      const start1 = gridToScreen(i, 0);
      const end1 = gridToScreen(i, GRID_SIZE);
      lines.push(
        <line
          key={`h-${i}`}
          x1={start1.x}
          y1={start1.y}
          x2={end1.x}
          y2={end1.y}
          className="grid-line"
        />
      );
      
      // Vertical lines (in rotated space)
      const start2 = gridToScreen(0, i);
      const end2 = gridToScreen(GRID_SIZE, i);
      lines.push(
        <line
          key={`v-${i}`}
          x1={start2.x}
          y1={start2.y}
          x2={end2.x}
          y2={end2.y}
          className="grid-line"
        />
      );
    }
    
    return lines;
  };
  
  // Render placed items
  const renderPlacedItems = () => {
    // Group items by ID to render each only once
    const renderedItems = new Set();
    const items = [];
    
    Object.values(placedItems).forEach(item => {
      if (renderedItems.has(item.id)) return;
      renderedItems.add(item.id);
      
      const SpriteComponent = getSprite(item.accessoryId);
      if (!SpriteComponent) return;
      
      // Diamond grid cells are TILE_SIZE * sqrt(2) in size due to 45° rotation
      const size = item.size * TILE_SIZE * Math.SQRT2;
      const isSelected = selectedItems.has(item.id);
      // Only show as "being dragged" (faded) if moving, not duplicating
      const isBeingDragged = isDraggingItem && !isDuplicating && draggingPlacedItem?.id === item.id;
      
      // Calculate diamond center for proper sprite positioning
      const diamondCenter = gridToScreen(item.originX + item.size / 2, item.originY + item.size / 2);
      
      // Calculate diamond outline vertices for selection
      const topCorner = gridToScreen(item.originX, item.originY);
      const rightCorner = gridToScreen(item.originX + item.size, item.originY);
      const bottomCorner = gridToScreen(item.originX + item.size, item.originY + item.size);
      const leftCorner = gridToScreen(item.originX, item.originY + item.size);
      
      // Create expanded hit area vertices (slightly larger than visual for easier clicking)
      const hitPadding = Math.max(15, size * 0.15); // Minimum 15px padding for small items
      const hitTop = { x: topCorner.x, y: topCorner.y - hitPadding };
      const hitRight = { x: rightCorner.x + hitPadding, y: rightCorner.y };
      const hitBottom = { x: bottomCorner.x, y: bottomCorner.y + hitPadding };
      const hitLeft = { x: leftCorner.x - hitPadding, y: leftCorner.y };
      
      items.push(
        <g
          key={item.id}
          className={`placed-item ${isSelected ? 'selected' : ''} ${isBeingDragged ? 'dragging' : ''}`}
          style={{ 
            cursor: isDraggingItem ? 'grabbing' : 'grab',
            opacity: isBeingDragged ? 0.4 : 1,
          }}
        >
          {/* Diamond-shaped hit area matching the grid cell shape */}
          <polygon
            points={`${hitTop.x},${hitTop.y} ${hitRight.x},${hitRight.y} ${hitBottom.x},${hitBottom.y} ${hitLeft.x},${hitLeft.y}`}
            fill="rgba(0,0,0,0.001)"
            pointerEvents="all"
            className="item-hit-area"
            data-item-id={item.id}
          />
          <g transform={`translate(${diamondCenter.x - size/2}, ${diamondCenter.y - size/2})`}>
            <SpriteComponent size={size} />
          </g>
          {isSelected && !isBeingDragged && (
            <polygon
              points={`${topCorner.x},${topCorner.y} ${rightCorner.x},${rightCorner.y} ${bottomCorner.x},${bottomCorner.y} ${leftCorner.x},${leftCorner.y}`}
              fill="none"
              stroke="var(--ice-light)"
              strokeWidth={3}
              strokeDasharray="8 4"
            />
          )}
        </g>
      );
    });
    
    return items;
  };
  
  // Render ghost preview (for both new items from sidebar and moving placed items)
  const renderGhost = () => {
    if (!ghostPosition) return null;
    
    // Determine what we're dragging
    let accessoryId, itemSize, excludeItemId = null;
    
    if (draggingAccessory) {
      // Dragging from sidebar
      const accessory = getAccessory(draggingAccessory);
      if (!accessory) return null;
      accessoryId = draggingAccessory;
      itemSize = accessory.size;
    } else if (isDraggingItem && draggingPlacedItem) {
      // Moving or duplicating a placed item
      accessoryId = draggingPlacedItem.accessoryId;
      itemSize = draggingPlacedItem.size;
      // When duplicating, don't exclude the original (it stays in place)
      excludeItemId = isDuplicating ? null : draggingPlacedItem.id;
    } else {
      return null;
    }
    
    const SpriteComponent = getSprite(accessoryId);
    if (!SpriteComponent) return null;
    
    // Adjust position to center
    const adjustedX = ghostPosition.x - Math.floor(itemSize / 2);
    const adjustedY = ghostPosition.y - Math.floor(itemSize / 2);
    
    // Diamond grid cells are TILE_SIZE * sqrt(2) in size due to 45° rotation
    const size = itemSize * TILE_SIZE * Math.SQRT2;
    
    // Check if placement is valid (exclude the item being moved)
    let isValid = canPlace(adjustedX, adjustedY, itemSize, excludeItemId);
    
    // Check Tree of Life uniqueness (for new placements and duplications)
    if (accessoryId === 'treeoflife' && hasTreeOfLife()) {
      // When duplicating, we're creating a new Tree of Life, so it's invalid
      // When moving (excludeItemId is set), the existing one is being moved so it's okay
      if (!excludeItemId) {
        isValid = false;
      }
    }
    
    // Calculate diamond center for proper sprite positioning
    const diamondCenter = gridToScreen(adjustedX + itemSize / 2, adjustedY + itemSize / 2);
    
    // Calculate diamond outline vertices for ghost preview
    const topCorner = gridToScreen(adjustedX, adjustedY);
    const rightCorner = gridToScreen(adjustedX + itemSize, adjustedY);
    const bottomCorner = gridToScreen(adjustedX + itemSize, adjustedY + itemSize);
    const leftCorner = gridToScreen(adjustedX, adjustedY + itemSize);
    
    return (
      <g className={`ghost-item ${isValid ? 'valid' : 'invalid'}`}>
        <g transform={`translate(${diamondCenter.x - size/2}, ${diamondCenter.y - size/2})`}>
          <SpriteComponent size={size} />
        </g>
        <polygon
          points={`${topCorner.x},${topCorner.y} ${rightCorner.x},${rightCorner.y} ${bottomCorner.x},${bottomCorner.y} ${leftCorner.x},${leftCorner.y}`}
          fill="none"
          stroke={isValid ? 'var(--success)' : 'var(--danger)'}
          strokeWidth={3}
        />
      </g>
    );
  };
  
  // Calculate grid bounds for background
  const topLeft = gridToScreen(0, 0);
  const topRight = gridToScreen(GRID_SIZE, 0);
  const bottomRight = gridToScreen(GRID_SIZE, GRID_SIZE);
  const bottomLeft = gridToScreen(0, GRID_SIZE);
  
  // Calculate viewBox to encompass the full island plus decorative elements
  const gridExtent = GRID_SIZE * TILE_SIZE * Math.SQRT2 / 2;
  const viewBoxSize = gridExtent * 2 + 1600; // Extra padding for icebergs and rocky islands
  
  // Create organic cliff path with bezier curves for natural look
  const createOrganicCliffPath = (offset, verticalOffset = 0, wobbleAmount = 15) => {
    const scale = 1 + offset / gridExtent;
    const points = [
      { x: topLeft.x * scale, y: topLeft.y * scale + verticalOffset },
      { x: topRight.x * scale, y: topRight.y * scale + verticalOffset },
      { x: bottomRight.x * scale, y: bottomRight.y * scale + verticalOffset },
      { x: bottomLeft.x * scale, y: bottomLeft.y * scale + verticalOffset },
    ];
    
    // Add organic wobble to each edge with multiple control points
    const createWobblyEdge = (start, end, numPoints = 4) => {
      let path = '';
      for (let i = 0; i < numPoints; i++) {
        const t1 = i / numPoints;
        const t2 = (i + 1) / numPoints;
        const mid = {
          x: start.x + (end.x - start.x) * ((t1 + t2) / 2),
          y: start.y + (end.y - start.y) * ((t1 + t2) / 2),
        };
        // Perpendicular offset for wobble
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        const wobble = (Math.sin(i * 2.5 + offset * 0.1) * wobbleAmount);
        mid.x += (-dy / len) * wobble;
        mid.y += (dx / len) * wobble;
        
        const p1 = { x: start.x + (end.x - start.x) * t1, y: start.y + (end.y - start.y) * t1 };
        const p2 = { x: start.x + (end.x - start.x) * t2, y: start.y + (end.y - start.y) * t2 };
        path += `Q${mid.x},${mid.y} ${p2.x},${p2.y} `;
      }
      return path;
    };
    
    return `M${points[0].x},${points[0].y} ${createWobblyEdge(points[0], points[1])} ${createWobblyEdge(points[1], points[2])} ${createWobblyEdge(points[2], points[3])} ${createWobblyEdge(points[3], points[0])} Z`;
  };
  
  // Cliff layers paths - more spread out for better visibility
  const cliffBasePath = createOrganicCliffPath(180, 120, 30);
  const cliffMidPath = createOrganicCliffPath(120, 75, 22);
  const cliffTopPath = createOrganicCliffPath(60, 38, 15);
  const snowEdgePath = createOrganicCliffPath(25, 12, 8);
  
  // Floating icebergs - large and impressive
  const icebergs = [
    { x: topRight.x + 380, y: topRight.y + 250, size: 450, rotation: 8 },
    { x: bottomRight.x + 350, y: bottomRight.y - 200, size: 520, rotation: 18 },
    { x: bottomLeft.x - 420, y: bottomLeft.y + 200, size: 480, rotation: -10 },
    { x: topLeft.x - 380, y: topLeft.y + 320, size: 400, rotation: 12 },
  ];
  
  // Rocky stone islands - substantial outcroppings
  const rockyIslands = [
    { x: topRight.x + 550, y: topRight.y - 100, size: 350, rotation: -5 },
    { x: bottomRight.x + 520, y: bottomRight.y + 250, size: 320, rotation: 15 },
    { x: bottomLeft.x - 580, y: bottomLeft.y - 150, size: 380, rotation: -18 },
    { x: topLeft.x - 550, y: topLeft.y - 130, size: 300, rotation: 8 },
    { x: (topRight.x + bottomRight.x) / 2 + 480, y: (topRight.y + bottomRight.y) / 2 + 50, size: 280, rotation: 22 },
    { x: (topLeft.x + bottomLeft.x) / 2 - 500, y: (topLeft.y + bottomLeft.y) / 2 - 30, size: 320, rotation: -12 },
  ];
  
  // Render a single iceberg - properly grounded in water
  const renderIceberg = (ice, index) => {
    const s = ice.size;
    return (
      <g key={index} transform={`translate(${ice.x}, ${ice.y}) rotate(${ice.rotation})`} className="iceberg">
        {/* Dark water shadow directly under iceberg */}
        <ellipse cx={0} cy={s * 0.1} rx={s * 0.48} ry={s * 0.14} fill="rgba(0,40,70,0.45)" />
        
        {/* Water surface showing iceberg is IN the water */}
        <ellipse cx={0} cy={s * 0.06} rx={s * 0.52} ry={s * 0.16} fill="rgba(25,90,120,0.35)" />
        
        {/* Foam ring at waterline */}
        <ellipse cx={0} cy={s * 0.03} rx={s * 0.45} ry={s * 0.12} fill="none" stroke="rgba(200,235,255,0.4)" strokeWidth="5" />
        
        {/* Underwater portion visible through water */}
        <path
          d={`M${-s*0.42},${s*0.02} Q${-s*0.48},${s*0.15} ${-s*0.25},${s*0.22} L${s*0.3},${s*0.18} Q${s*0.5},${s*0.12} ${s*0.45},${s*0.0} Z`}
          fill="#3a7d98"
          opacity="0.45"
        />
        
        {/* Main ice body - base at waterline */}
        <path
          d={`M${-s*0.42},${s*0.0} L${-s*0.45},${-s*0.15} L${-s*0.38},${-s*0.32} L${-s*0.18},${-s*0.48} L${s*0.02},${-s*0.55} L${s*0.22},${-s*0.46} L${s*0.4},${-s*0.28} L${s*0.48},${-s*0.1} L${s*0.45},${s*0.02} L${s*0.25},${s*0.04} L${0},${s*0.05} L${-s*0.25},${s*0.03} Z`}
          fill="url(#icebergGradient)"
        />
        
        {/* Left face - shadowed blue */}
        <path
          d={`M${-s*0.42},${s*0.0} L${-s*0.45},${-s*0.15} L${-s*0.38},${-s*0.32} L${-s*0.18},${-s*0.48} L${-s*0.1},${-s*0.2} L${-s*0.2},${-s*0.05} L${-s*0.25},${s*0.03} Z`}
          fill="#8eb8cc"
        />
        
        {/* Top surface - bright white */}
        <path
          d={`M${-s*0.32},${-s*0.3} L${-s*0.15},${-s*0.45} L${s*0.05},${-s*0.52} L${s*0.2},${-s*0.44} L${s*0.32},${-s*0.3} L${s*0.15},${-s*0.2} L${-s*0.05},${-s*0.18} L${-s*0.22},${-s*0.22} Z`}
          fill="#e5f2f8"
        />
        
        {/* Peak highlight - brightest */}
        <path
          d={`M${-s*0.1},${-s*0.42} L${s*0.05},${-s*0.5} L${s*0.15},${-s*0.42} L${s*0.05},${-s*0.3} L${-s*0.08},${-s*0.32} Z`}
          fill="#ffffff"
        />
        
        {/* Right face - light blue */}
        <path
          d={`M${s*0.32},${-s*0.3} L${s*0.42},${-s*0.15} L${s*0.45},${s*0.02} L${s*0.25},${s*0.04} L${s*0.2},${-s*0.12} L${s*0.22},${-s*0.22} Z`}
          fill="#c5dde8"
        />
        
        {/* Ice texture cracks */}
        <path
          d={`M${-s*0.2},${-s*0.28} L${-s*0.08},${-s*0.05} M${s*0.08},${-s*0.38} L${s*0.15},${-s*0.08} M${s*0.28},${-s*0.22} L${s*0.35},${-s*0.02}`}
          stroke="#a0c8d8"
          strokeWidth="2"
          fill="none"
          opacity="0.4"
        />
      </g>
    );
  };
  
  // Render a rocky stone island - properly grounded in water
  const renderRockyIsland = (rock, index) => {
    const s = rock.size;
    return (
      <g key={index} transform={`translate(${rock.x}, ${rock.y}) rotate(${rock.rotation})`} className="rocky-island">
        {/* Dark water shadow directly under rock */}
        <ellipse cx={0} cy={s * 0.08} rx={s * 0.5} ry={s * 0.15} fill="rgba(0,30,50,0.5)" />
        
        {/* Water surface around base - this grounds the rock */}
        <ellipse cx={0} cy={s * 0.05} rx={s * 0.55} ry={s * 0.18} fill="rgba(20,80,110,0.4)" />
        
        {/* Foam/wake at waterline */}
        <ellipse cx={0} cy={s * 0.02} rx={s * 0.48} ry={s * 0.12} fill="none" stroke="rgba(180,220,240,0.35)" strokeWidth="4" />
        
        {/* Main rock body - sitting IN the water (base at waterline) */}
        <path
          d={`M${-s*0.45},${s*0.02} L${-s*0.48},${-s*0.12} L${-s*0.42},${-s*0.28} L${-s*0.25},${-s*0.42} L${-s*0.05},${-s*0.48} L${s*0.18},${-s*0.44} L${s*0.35},${-s*0.32} L${s*0.45},${-s*0.15} L${s*0.48},${s*0.0} L${s*0.35},${s*0.05} L${s*0.1},${s*0.06} L${-s*0.15},${s*0.05} L${-s*0.35},${s*0.03} Z`}
          fill="url(#rockGradient)"
        />
        
        {/* Rock left face - darker shadow */}
        <path
          d={`M${-s*0.45},${s*0.02} L${-s*0.48},${-s*0.12} L${-s*0.42},${-s*0.28} L${-s*0.25},${-s*0.42} L${-s*0.15},${-s*0.22} L${-s*0.25},${-s*0.05} L${-s*0.35},${s*0.03} Z`}
          fill="#2d3842"
        />
        
        {/* Rock top surface - lighter with texture */}
        <path
          d={`M${-s*0.38},${-s*0.25} L${-s*0.22},${-s*0.4} L${-s*0.02},${-s*0.45} L${s*0.15},${-s*0.42} L${s*0.28},${-s*0.3} L${s*0.15},${-s*0.18} L${-s*0.05},${-s*0.15} L${-s*0.25},${-s*0.18} Z`}
          fill="#556270"
        />
        
        {/* Peak highlight */}
        <path
          d={`M${-s*0.12},${-s*0.38} L${s*0.05},${-s*0.42} L${s*0.12},${-s*0.35} L${s*0.02},${-s*0.28} L${-s*0.1},${-s*0.3} Z`}
          fill="#667580"
        />
        
        {/* Right face - mid tone */}
        <path
          d={`M${s*0.28},${-s*0.3} L${s*0.4},${-s*0.18} L${s*0.45},${-s*0.02} L${s*0.35},${s*0.05} L${s*0.25},${-s*0.1} L${s*0.2},${-s*0.2} Z`}
          fill="#4a5560"
        />
        
        {/* Snow cap on top */}
        <path
          d={`M${-s*0.18},${-s*0.38} L${-s*0.02},${-s*0.44} L${s*0.1},${-s*0.4} L${s*0.08},${-s*0.32} L${-s*0.05},${-s*0.3} L${-s*0.15},${-s*0.32} Z`}
          fill="#e5eef4"
        />
        <path
          d={`M${s*0.12},${-s*0.36} L${s*0.22},${-s*0.3} L${s*0.18},${-s*0.22} L${s*0.08},${-s*0.28} Z`}
          fill="#d8e5ed"
          opacity="0.9"
        />
        
        {/* Rock texture/cracks */}
        <path
          d={`M${-s*0.3},${-s*0.2} L${-s*0.15},${-s*0.05} M${s*0.05},${-s*0.32} L${s*0.12},${-s*0.1} M${s*0.25},${-s*0.25} L${s*0.32},${-s*0.05}`}
          stroke="#1a2530"
          strokeWidth="2"
          fill="none"
          opacity="0.35"
        />
      </g>
    );
  };
  
  // Render decorative rocks on cliff edges
  const cliffRocks = [
    { x: topLeft.x * 1.03, y: topLeft.y * 1.03 + 30, size: 25 },
    { x: topRight.x * 1.04, y: topRight.y * 1.04 + 35, size: 30 },
    { x: bottomRight.x * 1.02, y: bottomRight.y * 1.02 + 25, size: 20 },
    { x: bottomLeft.x * 1.03, y: bottomLeft.y * 1.03 + 40, size: 35 },
    { x: (topLeft.x + bottomLeft.x) / 2 * 1.04, y: (topLeft.y + bottomLeft.y) / 2 * 1.04 + 30, size: 28 },
    { x: (topRight.x + bottomRight.x) / 2 * 1.03, y: (topRight.y + bottomRight.y) / 2 * 1.03 + 25, size: 22 },
  ];
  
  const renderCliffRock = (rock, index) => {
    const s = rock.size;
    return (
      <g key={index} transform={`translate(${rock.x}, ${rock.y})`}>
        <path
          d={`M${-s*0.5},${s*0.2} L${-s*0.3},${-s*0.4} L${s*0.1},${-s*0.5} L${s*0.5},${-s*0.1} L${s*0.3},${s*0.4} L${-s*0.2},${s*0.3} Z`}
          fill="#3d4a58"
        />
        <path
          d={`M${-s*0.25},${-s*0.35} L${s*0.05},${-s*0.45} L${s*0.2},${-s*0.2} L${-s*0.1},${-s*0.15} Z`}
          fill="#4a5a6a"
          opacity="0.8"
        />
      </g>
    );
  };
  
  
  return (
    <div
      ref={containerRef}
      className="island-grid-container"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleGridClick}
      onContextMenu={handleContextMenu}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <svg
        className="island-grid"
        viewBox={`${-viewBoxSize/2} ${-viewBoxSize/2} ${viewBoxSize} ${viewBoxSize}`}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        }}
      >
        <defs>
          {/* Ocean caustics pattern - scales with zoom */}
          <pattern id="causticsPattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M20 20 Q40 0 60 20 T100 20 T140 20 T180 20" fill="none" stroke="rgba(120,200,240,0.08)" strokeWidth="3"/>
            <path d="M0 60 Q30 40 60 60 T120 60 T180 60" fill="none" stroke="rgba(120,200,240,0.06)" strokeWidth="2"/>
            <path d="M30 100 Q50 80 70 100 T110 100 T150 100" fill="none" stroke="rgba(120,200,240,0.07)" strokeWidth="2.5"/>
            <path d="M10 140 Q40 120 70 140 T130 140 T190 140" fill="none" stroke="rgba(120,200,240,0.05)" strokeWidth="2"/>
            <path d="M50 180 Q70 160 90 180 T130 180 T170 180" fill="none" stroke="rgba(120,200,240,0.06)" strokeWidth="2"/>
            <circle cx="45" cy="45" r="25" fill="rgba(100,180,220,0.03)" />
            <circle cx="145" cy="95" r="35" fill="rgba(100,180,220,0.025)" />
            <circle cx="85" cy="165" r="30" fill="rgba(100,180,220,0.03)" />
          </pattern>
          
          {/* Snow surface gradient with subtle texture */}
          <linearGradient id="snowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5faff" />
            <stop offset="30%" stopColor="#eaf3fa" />
            <stop offset="70%" stopColor="#e0ecf5" />
            <stop offset="100%" stopColor="#d5e5f0" />
          </linearGradient>
          
          {/* Iceberg gradient */}
          <linearGradient id="icebergGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8f4fc" />
            <stop offset="40%" stopColor="#c5dce8" />
            <stop offset="100%" stopColor="#a8c8d8" />
          </linearGradient>
          
          {/* Rocky island gradient */}
          <linearGradient id="rockGradient" x1="30%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#5a6570" />
            <stop offset="40%" stopColor="#4a5560" />
            <stop offset="100%" stopColor="#3a4550" />
          </linearGradient>
          
          {/* Rocky cliff gradients with more natural colors */}
          <linearGradient id="cliffGradient1" x1="30%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#5a6875" />
            <stop offset="50%" stopColor="#485563" />
            <stop offset="100%" stopColor="#3a4550" />
          </linearGradient>
          <linearGradient id="cliffGradient2" x1="30%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#455260" />
            <stop offset="50%" stopColor="#364150" />
            <stop offset="100%" stopColor="#262f3a" />
          </linearGradient>
          <linearGradient id="cliffGradient3" x1="30%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#2e3a45" />
            <stop offset="50%" stopColor="#1e2830" />
            <stop offset="100%" stopColor="#101820" />
          </linearGradient>
          
          {/* Foam/spray effect */}
          <filter id="foamBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          </filter>
          
          {/* Drop shadow for cliffs */}
          <filter id="cliffShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000" floodOpacity="0.4"/>
          </filter>
        </defs>
        
        {/* Ocean caustics overlay - scales with zoom */}
        <rect 
          x={-viewBoxSize/2} 
          y={-viewBoxSize/2} 
          width={viewBoxSize} 
          height={viewBoxSize} 
          fill="url(#causticsPattern)"
          className="ocean-caustics"
        />
        
        {/* Rocky stone islands */}
        <g className="rocky-islands">
          {rockyIslands.map((rock, i) => renderRockyIsland(rock, i))}
        </g>
        
        {/* Floating icebergs */}
        <g className="icebergs">
          {icebergs.map((ice, i) => renderIceberg(ice, i))}
        </g>
        
        {/* Cliff base (deepest shadow) */}
        <path
          d={cliffBasePath}
          fill="url(#cliffGradient3)"
          className="cliff-layer cliff-base"
        />
        
        {/* Cliff middle layer */}
        <path
          d={cliffMidPath}
          fill="url(#cliffGradient2)"
          className="cliff-layer cliff-mid"
        />
        
        {/* Cliff top layer */}
        <path
          d={cliffTopPath}
          fill="url(#cliffGradient1)"
          className="cliff-layer cliff-top"
          filter="url(#cliffShadow)"
        />
        
        {/* Decorative rocks on cliff edges */}
        <g className="cliff-rocks">
          {cliffRocks.map((rock, i) => renderCliffRock(rock, i))}
        </g>
        
        {/* Foam/spray at waterline */}
        <path
          d={cliffBasePath}
          fill="none"
          stroke="rgba(200,230,255,0.3)"
          strokeWidth="12"
          filter="url(#foamBlur)"
          className="water-foam"
        />
        <path
          d={cliffBasePath}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="6"
          className="water-foam-inner"
        />
        
        {/* Snow edge (lip) with highlight */}
        <path
          d={snowEdgePath}
          fill="#c9dde9"
          className="snow-edge"
        />
        <path
          d={snowEdgePath}
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="3"
          className="snow-edge-highlight"
        />
        
        {/* Island snow surface */}
        <polygon
          points={`${topLeft.x},${topLeft.y} ${topRight.x},${topRight.y} ${bottomRight.x},${bottomRight.y} ${bottomLeft.x},${bottomLeft.y}`}
          fill="url(#snowGradient)"
          className="island-background"
        />
        
        {/* Grid lines */}
        <g className="grid-lines">
          {renderGridLines()}
        </g>
        
        {/* Placed items */}
        <g className="placed-items">
          {renderPlacedItems()}
        </g>
        
        {/* Ghost preview */}
        {renderGhost()}
      </svg>
      
      {/* Zoom controls */}
      <div className="zoom-controls">
        <button onClick={() => setZoom(z => Math.min(2, z * 1.2))} title="Zoom In">+</button>
        <span>{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom(z => Math.max(0.1, z / 1.2))} title="Zoom Out">−</button>
      </div>
      
      {/* Instructions */}
      <div className="grid-instructions">
        <span>Scroll to zoom • Drag to pan • Click to select • Shift+click for multi-select • Delete key to remove • Shift+drag to duplicate</span>
      </div>
    </div>
  );
}

