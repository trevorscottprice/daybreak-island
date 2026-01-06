import { useState, useCallback, useEffect, useRef } from 'react';

const GRID_SIZE = 62;
const MAX_HISTORY = 100;
const STORAGE_KEY = 'whiteout-island-state';

// Create initial empty grid
const createEmptyGrid = () => {
  const grid = {};
  return grid;
};

// Load state from localStorage
const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load island state from storage:', e);
  }
  return null;
};

// Save state to localStorage
const saveToStorage = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save island state to storage:', e);
  }
};

export function useIslandState() {
  // Load initial state from localStorage or use empty grid
  const initialState = loadFromStorage() || createEmptyGrid();
  
  // Current state of placed items: { "x,y": { id, accessoryId, size } }
  const [placedItems, setPlacedItems] = useState(initialState);
  
  // History for undo/redo - initialize with the loaded state
  const [history, setHistory] = useState([initialState]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  // Track if this is initial mount to avoid double-saving
  const isInitialMount = useRef(true);
  
  // Selected items for deletion (Set of item IDs)
  const [selectedItems, setSelectedItems] = useState(new Set());
  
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
    // Remove from selection
    setSelectedItems(prev => {
      const next = new Set(prev);
      next.delete(itemId);
      return next;
    });
  }, [pushHistory]);
  
  // Remove multiple items at once (for deleting all selected)
  const removeItems = useCallback((itemIds) => {
    if (!itemIds || itemIds.size === 0) return;
    
    setPlacedItems(prev => {
      const newState = { ...prev };
      
      // Find and remove all tiles belonging to these items
      Object.keys(newState).forEach(key => {
        if (itemIds.has(newState[key]?.id)) {
          delete newState[key];
        }
      });
      
      pushHistory(newState);
      return newState;
    });
    setSelectedItems(new Set());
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
      setSelectedItems(new Set());
    }
  }, [history, historyIndex]);
  
  // Redo
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setPlacedItems(history[newIndex]);
      setSelectedItems(new Set());
    }
  }, [history, historyIndex]);
  
  // Clear all items from the island
  const clearIsland = useCallback(() => {
    const emptyState = createEmptyGrid();
    setPlacedItems(emptyState);
    setHistory([emptyState]);
    setHistoryIndex(0);
    setSelectedItems(new Set());
    saveToStorage(emptyState);
  }, []);
  
  // Save to localStorage whenever placedItems changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveToStorage(placedItems);
  }, [placedItems]);
  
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
        if (selectedItems.size > 0) {
          e.preventDefault();
          removeItems(selectedItems);
        }
      } else if (e.key === 'Escape') {
        setSelectedItems(new Set());
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, selectedItems, removeItems]);
  
  return {
    placedItems,
    selectedItems,
    setSelectedItems,
    canPlace,
    hasTreeOfLife,
    placeItem,
    removeItem,
    removeItems,
    moveItem,
    getItemAt,
    undo,
    redo,
    clearIsland,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
  };
}

