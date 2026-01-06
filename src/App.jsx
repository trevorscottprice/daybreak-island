import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { IslandGrid } from './components/IslandGrid';
import { useIslandState } from './hooks/useIslandState';
import './App.css';

function App() {
  const [draggingAccessory, setDraggingAccessory] = useState(null);
  
  const {
    placedItems,
    selectedItems,
    setSelectedItems,
    canPlace,
    hasTreeOfLife,
    placeItem,
    removeItem,
    moveItem,
    getItemAt,
    undo,
    redo,
    clearIsland,
    canUndo,
    canRedo,
  } = useIslandState();
  
  const handleDragStart = useCallback((accessoryId) => {
    setDraggingAccessory(accessoryId);
  }, []);
  
  const handleDragEnd = useCallback(() => {
    setDraggingAccessory(null);
  }, []);
  
  return (
    <div className="app">
      <Sidebar
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        hasTreeOfLife={hasTreeOfLife}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        onClear={clearIsland}
        hasItems={Object.keys(placedItems).length > 0}
      />
      <IslandGrid
        placedItems={placedItems}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
        canPlace={canPlace}
        placeItem={placeItem}
        removeItem={removeItem}
        moveItem={moveItem}
        getItemAt={getItemAt}
        draggingAccessory={draggingAccessory}
        hasTreeOfLife={hasTreeOfLife}
      />
    </div>
  );
}

export default App;

