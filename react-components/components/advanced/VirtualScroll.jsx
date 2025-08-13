import React, { useEffect, useMemo, useRef, useState } from 'react';

export default function VirtualScroll() {
  const [datasetSize, setDatasetSize] = useState(10000);
  const itemHeight = 56; // approximate height of a row per CSS
  const viewportRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const items = useMemo(() => Array.from({ length: datasetSize }, (_, i) => createItem(i + 1)), [datasetSize]);

  const viewportHeight = 560; // fixed viewport for demo; CSS controls exact look
  const visibleCount = Math.ceil(viewportHeight / itemHeight) + 4; // overscan 4
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - 2);
  const endIndex = Math.min(items.length, startIndex + visibleCount);
  const beforeHeight = startIndex * itemHeight;
  const afterHeight = (items.length - endIndex) * itemHeight;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    function onScroll() {
      setScrollTop(el.scrollTop);
    }
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  function createItem(index) {
    return {
      id: index,
      title: `Item #${index.toLocaleString()}`,
      subtitle: `This is a description for item ${index}`,
    };
  }

  return (
    <div className="virtual-scroll-demo">
      <div className="demo-controls">
        <label className="control-group">
          <span>Dataset Size:</span>
          <select value={datasetSize} onChange={(e) => setDatasetSize(parseInt(e.target.value, 10))} id="virtual-dataset-size">
            <option value={1000}>1,000 items</option>
            <option value={10000}>10,000 items</option>
            <option value={100000}>100,000 items</option>
          </select>
        </label>
        <div className="performance-stats">
          <span className="stat-item">Rendered: <strong id="rendered-count">{Math.max(0, endIndex - startIndex)}</strong> items</span>
          <span className="stat-item">Memory: <strong id="memory-usage">Optimized</strong></span>
        </div>
      </div>

      <div className="virtual-scroll-container" id="virtual-scroll-container">
        <div className="virtual-scroll-viewport" id="virtual-viewport" ref={viewportRef} style={{ height: viewportHeight }}>
          <div className="virtual-scroll-spacer-before" id="virtual-spacer-before" style={{ height: beforeHeight }} />
          <div className="virtual-scroll-content" id="virtual-content">
            {items.slice(startIndex, endIndex).map(item => (
              <div key={item.id} className="virtual-item" style={{ height: itemHeight }}>
                <div className="item-title">{item.title}</div>
                <div className="item-subtitle">{item.subtitle}</div>
              </div>
            ))}
          </div>
          <div className="virtual-scroll-spacer-after" id="virtual-spacer-after" style={{ height: afterHeight }} />
        </div>
        <div className="virtual-scroll-info">
          <div className="scroll-position">
            <span>Position: <strong id="scroll-position">{scrollTop}</strong></span>
            <span>Visible Range: <strong id="visible-range">{startIndex}-{endIndex}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}


