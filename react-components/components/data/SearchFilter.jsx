import React, { useMemo, useState } from 'react';

// SearchFilter
// Replicates the Search & Filter Interface from index.html using the exact
// CSS class names to ensure visual parity.
// Props:
// - onChange(filters): callback with current filters { query, category, price, status, sort, tags }
// - defaultFilters: initial values
export default function SearchFilter({ onChange, defaultFilters }) {
  const [query, setQuery] = useState(defaultFilters?.query ?? '');
  const [category, setCategory] = useState(defaultFilters?.category ?? 'All Categories');
  const [price, setPrice] = useState(defaultFilters?.price ?? 'Any Price');
  const [status, setStatus] = useState(defaultFilters?.status ?? 'All Status');
  const [sort, setSort] = useState(defaultFilters?.sort ?? 'Name A-Z');

  const tags = useMemo(() => {
    const initial = defaultFilters?.tags ?? [
      { label: 'Category: Education', key: 'category:Education' },
      { label: 'Price: $100+', key: 'price:100+' },
      { label: 'Status: Active', key: 'status:Active' },
    ];
    return initial;
  }, [defaultFilters]);

  const [activeTags, setActiveTags] = useState(tags);

  function emitChange(next) {
    onChange && onChange({
      query, category, price, status, sort, tags: activeTags,
      ...next,
    });
  }

  function removeTag(key) {
    const nextTags = activeTags.filter(t => t.key !== key);
    setActiveTags(nextTags);
    emitChange({ tags: nextTags });
  }

  return (
    <div className="search-filter-panel">
      <div className="search-bar">
        <span className="search-icon-advanced">🔍</span>
        <input
          type="text"
          className="search-field-advanced"
          placeholder="Search all products, customers, and orders..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); emitChange({ query: e.target.value }); }}
        />
      </div>

      <div className="filter-tags">
        {activeTags.map(tag => (
          <div key={tag.key} className="filter-tag">
            {tag.label}
            <button className="filter-tag-remove" onClick={() => removeTag(tag.key)}>×</button>
          </div>
        ))}
      </div>

      <div className="filter-grid">
        <div className="filter-group">
          <label className="filter-label">Category</label>
          <select className="filter-select" value={category} onChange={(e) => { setCategory(e.target.value); emitChange({ category: e.target.value }); }}>
            <option>All Categories</option>
            <option>Education</option>
            <option>Services</option>
            <option>Digital</option>
            <option>Physical</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Price Range</label>
          <select className="filter-select" value={price} onChange={(e) => { setPrice(e.target.value); emitChange({ price: e.target.value }); }}>
            <option>Any Price</option>
            <option>Under $50</option>
            <option>$50 - $100</option>
            <option>$100 - $500</option>
            <option>$500+</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Status</label>
          <select className="filter-select" value={status} onChange={(e) => { setStatus(e.target.value); emitChange({ status: e.target.value }); }}>
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Draft</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Sort By</label>
          <select className="filter-select" value={sort} onChange={(e) => { setSort(e.target.value); emitChange({ sort: e.target.value }); }}>
            <option>Name A-Z</option>
            <option>Name Z-A</option>
            <option>Price Low-High</option>
            <option>Price High-Low</option>
            <option>Date Created</option>
          </select>
        </div>
      </div>
    </div>
  );
}


