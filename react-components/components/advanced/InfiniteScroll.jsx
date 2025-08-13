import React, { useEffect, useRef, useState } from 'react';

export default function InfiniteScroll() {
  const totalItems = 1000;
  const itemsPerPage = 20;
  const threshold = 200; // px from bottom

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isEnd, setIsEnd] = useState(false);

  const containerRef = useRef(null);

  useEffect(() => {
    reset();
  }, []);

  function reset() {
    const initial = [];
    for (let i = 1; i <= itemsPerPage; i++) initial.push(createItem(i));
    setItems(initial);
    setPage(1);
    setIsEnd(false);
    setIsLoading(false);
  }

  function createItem(index) {
    const names = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Emma Brown', 'Frank Miller', 'Grace Lee', 'Henry Taylor'];
    const companies = ['TechCorp', 'DesignStudio', 'StartupInc', 'ConsultingCo', 'SolutionsPro', 'InnovateLab'];
    const name = names[index % names.length];
    const company = companies[index % companies.length];
    return {
      id: index,
      name,
      title: ['Product Manager', 'UX Designer', 'Software Engineer', 'Data Analyst'][index % 4],
      company,
      email: `${name.toLowerCase().split(' ').join('.')}@${company.toLowerCase()}.com`,
      time: `${(index % 59) + 1}m ago`,
    };
  }

  function loadMore() {
    if (isLoading || isEnd) return;
    const currentCount = items.length;
    if (currentCount >= totalItems) {
      setIsEnd(true);
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const start = page * itemsPerPage + 1;
      const end = Math.min(start + itemsPerPage - 1, totalItems);
      const next = [];
      for (let i = start; i <= end; i++) next.push(createItem(i));
      setItems(prev => [...prev, ...next]);
      setPage(prev => prev + 1);
      setIsLoading(false);
      if (end >= totalItems) setIsEnd(true);
    }, 500);
  }

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function onScroll() {
      const { scrollTop, clientHeight, scrollHeight } = el;
      if (scrollTop + clientHeight >= scrollHeight - threshold) {
        loadMore();
      }
    }
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, [items, isLoading, isEnd]);

  return (
    <div className="infinite-scroll-demo">
      <div className="demo-controls">
        <button className="btn btn-primary" onClick={reset}>Reset Demo</button>
        <div className="demo-stats">
          <span className="stat-item">Loaded: <strong id="loaded-count">{items.length}</strong> items</span>
          <span className="stat-item">Total: <strong id="total-count">{totalItems}</strong> items</span>
        </div>
      </div>

      <div className="infinite-scroll-container" id="infinite-scroll-container" ref={containerRef}>
        <div className="infinite-scroll-list" id="infinite-scroll-list">
          {items.map(item => (
            <div key={item.id} className="infinite-item">
              <div className="item-avatar">{item.name.split(' ').map(n => n[0]).join('')}</div>
              <div className="item-content">
                <div className="item-title">{item.name} <span className="item-role">— {item.title}</span></div>
                <div className="item-subtitle">{item.company} • {item.email}</div>
              </div>
              <div className="item-meta-time">{item.time}</div>
            </div>
          ))}
        </div>

        <div className="infinite-loading" id="infinite-loading" style={{ display: isLoading ? 'flex' : 'none' }}>
          <div className="loading-spinner"></div>
          <span className="loading-text">Loading more items...</span>
        </div>

        <div className="infinite-end" id="infinite-end" style={{ display: isEnd ? 'flex' : 'none' }}>
          <div className="end-icon">✅</div>
          <span className="end-text">All items loaded!</span>
        </div>
      </div>
    </div>
  );
}


