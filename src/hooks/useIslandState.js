import { useState, useCallback, useEffect } from 'react';

const GRID_SIZE = 62;
const MAX_HISTORY = 100;

// Create initial empty grid
const createEmptyGrid = () => {
  const grid = {};
  return grid;
};

export function useIslandState() {
  // Current state of placed items: { "x,y": { id, accessoryId, size } }
  const [placedItems, setPlacedItems] = useState(createEmptyGrid);
  
  // History for undo/redo
  const [history, setHistory] = useState([createEmptyGrid()]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  // Selected item for deletion
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Push new state to history
  const pushHistory = useCallback((newState) => {
    setHistory(prev => {
      // Remove any future states if we're not at the end
      const newHistory = prev.slice(0, historyIndex + 1);
      // Add new state
      newHistory.push(newState);
      // Keep only last MAX_HISTORY states
      if (newHistory.length > MAX_HISTORY) {
        newHistory.shift();
        return newHistory;
      }
      return newHistory;
    });
    setHistoryIndex(prev => Math.min(prev + 1, MAX_HISTORY - 1));
  }, [historyIndex]);
  
  // Check if a position is valid for placement
  // excludeItemId: optional item ID to ignore (used when moving an item)
  const canPlace = useCallback((x, y, size, excludeItemId = null) => {
    // Check bounds
    if (x < 0 || y < 0 || x + size > GRID_SIZE || y + size > GRID_SIZE) {
      return false;
    }
    
    // Check for overlaps with existing items
    for (let dx = 0; dx < size; dx++) {
      for (let dy = 0; dy < size; dy++) {
        const key = `${x + dx},${y + dy}`;
        const existingItem = placedItems[key];
        // Allow overlap with the item being moved
        if (existingItem && existingItem.id !== excludeItemId) {
          return false;
        }
      }
    }
    
    return true;
  }, [placedItems]);
  
  // Check if Tree of Life is already placed
  const hasTreeOfLife = useCallback(() => {
    return Object.values(placedItems).some(item => item.accessoryId === 'treeoflife');
  }, [placedItems]);
  
  // Place an item
  const placeItem = useCallback((x, y, accessory) => {
    if (!canPlace(x, y, accessory.size)) {
      return false;
    }
    
    // Check Tree of Life uniqueness
    if (accessory.id === 'treeoflife' && hasTreeOfLife()) {
      return false;
    }
    
    const itemId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    setPlacedItems(prev => {
      const newState = { ...prev };
      
      // Mark all tiles this item occupies
      for (let dx = 0; dx < accessory.size; dx++) {
        for (let dy = 0; dy < accessory.size; dy++) {
          const key = `${x + dx},${y + dy}`;
          newState[key] = {
            id: itemId,
            accessoryId: accessory.id,
            size: accessory.size,
            originX: x,
            originY: y,
            offsetX: dx,
            offsetY: dy,
          };
        }
      }
      
      pushHistory(newState);
      return newState;
    });
    
    return true;
  }, [canPlace, hasTreeOfLife, pushHistory]);
  
  // Remove an item by its ID
  const removeItem = useCallback((itemId) => {
    setPlacedItems(prev => {
      const newState = { ...prev };
      
      // Find and remove all tiles belonging to this item
      Object.keys(newState).forEach(key => {
        if (newState[key]?.id === itemId) {
          delete newState[key];
        }
      });
      
      pushHistory(newState);
      return newState;
    });
    setSelectedItem(null);
  }, [pushHistory]);
  
  // Move an item to a new position
  const moveItem = useCallback((itemId, newX, newY) => {
    // Find the item's data
    const itemData = Object.values(placedItems).find(item => item.id === itemId);
    if (!itemData) return false;
    
    const { accessoryId, size } = itemData;
    
    // Check if new position is valid (excluding the item being moved)
    if (!canPlace(newX, newY, size, itemId)) {
      return false;
    }
    
    setPlacedItems(prev => {
      const newState = { ...prev };
      
      // Remove from old position
      Object.keys(newState).forEach(key => {
        if (newState[key]?.id === itemId) {
          delete newState[key];
        }
      });
      
      // Place at new position
      for (let dx = 0; dx < size; dx++) {
        for (let dy = 0; dy < size; dy++) {
          const key = `${newX + dx},${newY + dy}`;
          newState[key] = {
            id: itemId,
            accessoryId,
            size,
            originX: newX,
            originY: newY,
            offsetX: dx,
            offsetY: dy,
          };
        }
      }
      
      pushHistory(newState);
      return newState;
    });
    
    return true;
  }, [placedItems, canPlace, pushHistory]);
  
  // Get item at position
  const getItemAt = useCallback((x, y) => {
    const key = `${x},${y}`;
    return placedItems[key] || null;
  }, [placedItems]);
  
  // Undo
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setPlacedItems(history[newIndex]);
      setSelectedItem(null);
    }
  }, [history, historyIndex]);
  
  // Redo
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setPlacedItems(history[newIndex]);
      setSelectedItem(null);
    }
  }, [history, historyIndex]);
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        undo();
      } else if (e.ctrlKey && e.key === 'y') {
        e.preventDefault();
        redo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedItem) {
          e.preventDefault();
          removeItem(selectedItem);
        }
      } else if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, selectedItem, removeItem]);
  
  return {
    placedItems,
    selectedItem,
    setSelectedItem,
    canPlace,
    hasTreeOfLife,
    placeItem,
    removeItem,
    moveItem,
    getItemAt,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
  };
}

