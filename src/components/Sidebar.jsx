import React, { useState } from 'react';
import { ACCESSORIES, CATEGORY_NAMES } from '../data/accessories';
import { getSprite } from '../sprites';
import './Sidebar.css';

export function Sidebar({ 
  onDragStart, 
  onDragEnd, 
  hasTreeOfLife,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onClear,
  hasItems,
}) {
  const [expandedCategories, setExpandedCategories] = useState({
    decorations: true,
    buildings2x2: true,
    buildings3x3: true,
    buildings4x4: true,
    special: true,
  });
  
  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category],
    }));
  };
  
  const handleDragStart = (e, accessoryId) => {
    e.dataTransfer.setData('text/plain', accessoryId);
    e.dataTransfer.effectAllowed = 'copy';
    onDragStart(accessoryId);
  };
  
  const handleDragEnd = () => {
    onDragEnd();
  };
  
  const renderAccessoryItem = (accessory) => {
    const SpriteComponent = getSprite(accessory.id);
    const isDisabled = accessory.id === 'treeoflife' && hasTreeOfLife();
    
    return (
      <div
        key={accessory.id}
        className={`accessory-item ${isDisabled ? 'disabled' : ''}`}
        draggable={!isDisabled}
        onDragStart={(e) => !isDisabled && handleDragStart(e, accessory.id)}
        onDragEnd={handleDragEnd}
        title={isDisabled ? 'Only one Tree of Life allowed!' : accessory.name}
      >
        <div className="accessory-sprite">
          {SpriteComponent && <SpriteComponent size={48} />}
        </div>
        <span className="accessory-name">{accessory.name}</span>
        {accessory.unique && <span className="unique-badge">★</span>}
      </div>
    );
  };
  
  const renderCategory = (categoryKey) => {
    const items = ACCESSORIES[categoryKey];
    const isExpanded = expandedCategories[categoryKey];
    
    return (
      <div key={categoryKey} className="category">
        <button 
          className="category-header"
          onClick={() => toggleCategory(categoryKey)}
        >
          <span className="category-icon">{isExpanded ? '▼' : '▶'}</span>
          <span className="category-name">{CATEGORY_NAMES[categoryKey]}</span>
          <span className="category-count">{items.length}</span>
        </button>
        
        {isExpanded && (
          <div className="category-items">
            {items.map(renderAccessoryItem)}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <aside className="sidebar">
      <header className="sidebar-header">
        <h1 className="sidebar-title">
          <span className="title-icon">❄</span>
          Daybreak Island
        </h1>
        <p className="sidebar-subtitle">Layout Designer</p>
      </header>
      
      <div className="sidebar-actions">
        <button 
          className="action-btn"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>
        <button 
          className="action-btn"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </button>
        <button 
          className="action-btn action-btn-danger"
          onClick={() => {
            if (window.confirm('Are you sure you want to clear the entire island? This cannot be undone.')) {
              onClear();
            }
          }}
          disabled={!hasItems}
          title="Clear all items"
        >
          ✕ Clear
        </button>
      </div>
      
      <div className="sidebar-content">
        {Object.keys(ACCESSORIES).map(renderCategory)}
      </div>
      
      <footer className="sidebar-footer">
        <div className="help-text">
          <p>Drag items to place</p>
          <p>Click to select • Delete to remove</p>
        </div>
      </footer>
    </aside>
  );
}

