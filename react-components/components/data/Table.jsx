/*
  DataTable
  - Visual parity with original index.html relies on existing global CSS classes in styles/components.css.
  - Key hooks: `table-container`, `table-header` (beige header spacing), `table-advanced` (cell padding, alignment),
    `sortable` + `sort-asc`/`sort-desc` (arrow indicators), `row-checkbox`, `list-action-btn`, and filter dropdown classes.
  - Do not change these class names unless updating corresponding CSS; they drive spacing, alignment, and colors.
*/
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

// Dataset derived from the example rows in index.html
const INITIAL_ROWS = [
  { id: 1, name: "ThriveCart Pro", category: "Software", price: "$97/month", status: "Active" },
  { id: 2, name: "Sales Funnel Builder", category: "Tool", price: "$47/month", status: "Active" },
  { id: 3, name: "Email Marketing Suite", category: "Service", price: "$29/month", status: "Pending" },
];

function statusBadge(status) {
  const cls = status === 'Active' ? 'badge badge-success' : status === 'Inactive' ? 'badge badge-danger' : 'badge badge-warning';
  return <span className={cls}>{status}</span>;
}

export default function DataTable() {
  const [rows] = React.useState(INITIAL_ROWS);
  const [selectedIds, setSelectedIds] = React.useState(new Set());
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("all"); // all | active | inactive
  const [showFilter, setShowFilter] = React.useState(false);
  const [sort, setSort] = React.useState({ column: null, dir: 'asc' });

  // Filter + search
  const filteredRows = React.useMemo(() => {
    return rows.filter(r => {
      const matchesFilter = filter === 'all' || (filter === 'active' && r.status === 'Active') || (filter === 'inactive' && r.status === 'Inactive');
      const matchesSearch = !search || r.name.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [rows, filter, search]);

  // Sort
  const sortedRows = React.useMemo(() => {
    if (!sort.column) return filteredRows;
    const asc = sort.dir === 'asc' ? 1 : -1;
    const copy = [...filteredRows];
    copy.sort((a, b) => {
      const va = a[sort.column];
      const vb = b[sort.column];
      if (sort.column === 'price') {
        const na = Number(String(va).replace(/[^0-9.]/g, ''));
        const nb = Number(String(vb).replace(/[^0-9.]/g, ''));
        return (na - nb) * asc;
      }
      return String(va).localeCompare(String(vb)) * asc;
    });
    return copy;
  }, [filteredRows, sort]);

  const visibleAllChecked = sortedRows.length > 0 && sortedRows.every(r => selectedIds.has(r.id));
  const visibleSomeChecked = sortedRows.some(r => selectedIds.has(r.id)) && !visibleAllChecked;

  const toggleAllVisible = (checked) => {
    const next = new Set(selectedIds);
    sortedRows.forEach(r => {
      if (checked) next.add(r.id); else next.delete(r.id);
    });
    setSelectedIds(next);
  };

  const toggleRow = (id, checked) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id); else next.delete(id);
    setSelectedIds(next);
  };

  const onSort = (column) => {
    setSort(prev => {
      if (prev.column === column) {
        return { column, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      }
      return { column, dir: 'asc' };
    });
  };

  const selectedCount = selectedIds.size;

  const sortClass = (column) => {
    if (sort.column !== column) return 'sortable';
    return `sortable sort-${sort.dir}`;
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <h3 className="table-title">Product Inventory</h3>
        <div className="table-controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filter-dropdown">
            <button className="filter-button" onClick={() => setShowFilter((s) => !s)}>
              Filter ▼
            </button>
            <div className={`filter-menu ${showFilter ? 'active' : ''}`} id="filter-menu">
              <div className="filter-option" onClick={() => { setFilter('all'); setShowFilter(false); }}>All Products</div>
              <div className="filter-option" onClick={() => { setFilter('active'); setShowFilter(false); }}>Active</div>
              <div className="filter-option" onClick={() => { setFilter('inactive'); setShowFilter(false); }}>Inactive</div>
            </div>
          </div>
        </div>
      </div>

      {selectedCount > 0 && (
        <div className="bulk-actions" id="bulk-actions">
          <span className="selected-count">{selectedCount} items selected</span>
          <button className="bulk-action-btn" onClick={() => {}}>Promote</button>
          <button className="bulk-action-btn" onClick={() => {}}>Deactivate</button>
          <button className="bulk-action-btn" onClick={() => {}}>Export</button>
          <button className="bulk-action-btn" onClick={() => setSelectedIds(new Set())}>Clear Selection</button>
        </div>
      )}

      <table className="table-advanced">
        <thead>
          <tr>
            <th style={{ width: 40 }}>
              <input
                type="checkbox"
                className="row-checkbox"
                checked={visibleAllChecked}
                ref={el => { if (el) el.indeterminate = visibleSomeChecked; }}
                onChange={(e) => toggleAllVisible(e.target.checked)}
              />
            </th>
            <th className={sortClass('name')} onClick={() => onSort('name')}>Product Name</th>
            <th className={sortClass('category')} onClick={() => onSort('category')}>Category</th>
            <th className={sortClass('price')} onClick={() => onSort('price')}>Price</th>
            <th className={sortClass('status')} onClick={() => onSort('status')}>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((r) => (
            <tr key={r.id}>
              <td>
                <input
                  type="checkbox"
                  className="row-checkbox"
                  checked={selectedIds.has(r.id)}
                  onChange={(e) => toggleRow(r.id, e.target.checked)}
                />
              </td>
              <td>{r.name}</td>
              <td>{r.category}</td>
              <td>{r.price}</td>
              <td>{statusBadge(r.status)}</td>
              <td>
                <button className="list-action-btn">Edit</button>
                <button className="list-action-btn">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
