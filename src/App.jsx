import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { IslandGrid } from './components/IslandGrid';
import { useIslandState } from './hooks/useIslandState';
import './App.css';

function App() {
  const [draggingAccessory, setDraggingAccessory] = useState(null);
  
  const {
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
      />
      <IslandGrid
        placedItems={placedItems}
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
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

