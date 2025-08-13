import React, { useCallback, useMemo, useRef, useState } from 'react';

const INITIAL_DATA = [
  { id: 1, name: 'John Smith', email: 'john.smith@example.com', role: 'Admin', status: 'Active', created: '2023-01-15' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah.j@example.com', role: 'Editor', status: 'Active', created: '2023-02-20' },
  { id: 3, name: 'Mike Wilson', email: 'mike.w@example.com', role: 'User', status: 'Inactive', created: '2023-03-10' },
  { id: 4, name: 'Emma Davis', email: 'emma.davis@example.com', role: 'Viewer', status: 'Active', created: '2023-04-05' },
  { id: 5, name: 'Alex Chen', email: 'alex.chen@example.com', role: 'Editor', status: 'Pending', created: '2023-05-12' },
  { id: 6, name: 'Lisa Brown', email: 'lisa.brown@example.com', role: 'User', status: 'Active', created: '2023-06-18' },
  { id: 7, name: 'David Miller', email: 'david.m@example.com', role: 'Admin', status: 'Active', created: '2023-07-22' },
  { id: 8, name: 'Rachel Green', email: 'rachel.g@example.com', role: 'Viewer', status: 'Inactive', created: '2023-08-30' }
];

const ALL_COLUMNS = ['select', 'id', 'name', 'email', 'role', 'status', 'created', 'actions'];

export default function AdvancedTable() {
  const [tableData, setTableData] = useState(INITIAL_DATA);
  const [selectedRowIds, setSelectedRowIds] = useState(() => new Set());
  const [columnOrder, setColumnOrder] = useState(ALL_COLUMNS);
  const [pinnedLeft, setPinnedLeft] = useState(['select']);
  const [pinnedRight, setPinnedRight] = useState(['actions']);
  const [columnVisible, setColumnVisible] = useState(() => ({
    select: true, id: true, name: true, email: true, role: true, status: true, created: true, actions: true,
  }));
  const [columnWidths, setColumnWidths] = useState({
    select: 60, id: 80, name: 200, email: 250, role: 100, status: 100, created: 140, actions: 120,
  });
  const [sortState, setSortState] = useState({ column: null, direction: 'asc' });
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saveViewOpen, setSaveViewOpen] = useState(false);
  const [inlineEdit, setInlineEdit] = useState({ open: false, rowId: null, draft: {} });

  const resizingRef = useRef({ active: false, column: null, startX: 0, startWidth: 0 });

  const visibleColumns = useMemo(() => columnOrder.filter(c => columnVisible[c]), [columnOrder, columnVisible]);

  const sortedData = useMemo(() => {
    if (!sortState.column) return tableData;
    const data = [...tableData];
    data.sort((a, b) => {
      const aVal = a[sortState.column];
      const bVal = b[sortState.column];
      const mod = sortState.direction === 'asc' ? 1 : -1;
      return aVal < bVal ? -mod : aVal > bVal ? mod : 0;
    });
    return data;
  }, [tableData, sortState]);

  const toggleAll = useCallback((checked) => {
    const next = new Set(selectedRowIds);
    next.clear();
    if (checked) tableData.forEach(r => next.add(r.id));
    setSelectedRowIds(next);
  }, [selectedRowIds, tableData]);

  const toggleRow = useCallback((id, checked) => {
    const next = new Set(selectedRowIds);
    if (checked) next.add(id); else next.delete(id);
    setSelectedRowIds(next);
  }, [selectedRowIds]);

  const onSort = useCallback((column) => {
    setSortState(prev => prev.column === column
      ? { column, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
      : { column, direction: 'asc' }
    );
  }, []);

  const startResize = (e, column) => {
    const startWidth = columnWidths[column] ?? e.currentTarget.parentElement.offsetWidth;
    resizingRef.current = { active: true, column, startX: e.clientX, startWidth };
    window.addEventListener('mousemove', onResizeMove);
    window.addEventListener('mouseup', stopResize);
    e.preventDefault();
  };

  const onResizeMove = (e) => {
    const { active, column, startX, startWidth } = resizingRef.current;
    if (!active || !column) return;
    const diff = e.clientX - startX;
    const newWidth = Math.max(80, startWidth + diff);
    setColumnWidths(prev => ({ ...prev, [column]: newWidth }));
  };

  const stopResize = () => {
    resizingRef.current = { active: false, column: null, startX: 0, startWidth: 0 };
    window.removeEventListener('mousemove', onResizeMove);
    window.removeEventListener('mouseup', stopResize);
  };

  const onDragStart = (e, column) => {
    e.dataTransfer.setData('text/plain', column);
    e.currentTarget.classList.add('column-dragging');
  };
  const onDragOver = (e) => { e.preventDefault(); e.currentTarget.classList.add('column-drag-over'); };
  const onDragLeave = (e) => { e.currentTarget.classList.remove('column-drag-over'); };
  const onDrop = (e, targetColumn) => {
    e.preventDefault();
    const dragged = e.dataTransfer.getData('text/plain');
    if (!dragged || dragged === targetColumn) return;
    setColumnOrder(prev => {
      const next = prev.filter(c => c !== dragged);
      const idx = next.indexOf(targetColumn);
      next.splice(idx, 0, dragged);
      return [...next];
    });
    document.querySelectorAll('.column-drag-over').forEach(el => el.classList.remove('column-drag-over'));
  };
  const onDragEnd = (e) => { e.currentTarget.classList.remove('column-dragging'); };

  const pinColumn = (column, position) => {
    setPinnedLeft(prev => position === 'left' ? Array.from(new Set([...prev, column])) : prev.filter(c => c !== column));
    setPinnedRight(prev => position === 'right' ? Array.from(new Set([...prev, column])) : prev.filter(c => c !== column));
    if (position === 'none') {
      setPinnedLeft(prev => prev.filter(c => c !== column));
      setPinnedRight(prev => prev.filter(c => c !== column));
    }
  };

  const resetColumns = () => {
    setColumnOrder(ALL_COLUMNS);
    setPinnedLeft(['select']);
    setPinnedRight(['actions']);
    setColumnVisible({ select: true, id: true, name: true, email: true, role: true, status: true, created: true, actions: true });
    setColumnWidths({ select: 60, id: 80, name: 200, email: 250, role: 100, status: 100, created: 140, actions: 120 });
    setSortState({ column: null, direction: 'asc' });
  };

  const viewApply = (value) => {
    const views = {
      '': null,
      'all-users': { sort: { column: 'name', direction: 'asc' } },
      'active-users': { sort: { column: 'created', direction: 'desc' }, filter: (r) => r.status === 'Active' },
      'recent-signups': { sort: { column: 'created', direction: 'desc' }, filter: (r) => new Date(r.created) > new Date('2023-06-01') },
    };
    const v = views[value];
    if (!v) { setSortState({ column: null, direction: 'asc' }); setTableData(INITIAL_DATA); return; }
    setSortState(v.sort);
    setTableData(v.filter ? INITIAL_DATA.filter(v.filter) : INITIAL_DATA);
  };

  const exportData = (format, rows) => {
    const data = rows ?? tableData;
    let content = '';
    if (format === 'csv') {
      if (!data.length) return;
      const headers = Object.keys(data[0]);
      const lines = [headers.join(','), ...data.map(r => headers.map(h => {
        const val = r[h];
        return typeof val === 'string' && val.includes(',') ? `"${val}"` : val;
      }).join(','))];
      content = lines.join('\n');
    } else if (format === 'json') {
      content = JSON.stringify(data, null, 2);
    }
    const mime = format === 'csv' ? 'text/csv' : 'application/json';
    const filename = `table-export.${format}`;
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    if (window.showToast) window.showToast('success', 'Export Complete', `Data exported as ${format.toUpperCase()}`);
  };

  const beginInlineEdit = (row) => {
    setInlineEdit({ open: true, rowId: row.id, draft: { ...row } });
  };
  const saveInlineEdit = () => {
    setTableData(prev => prev.map(r => r.id === inlineEdit.rowId ? { ...inlineEdit.draft } : r));
    setInlineEdit({ open: false, rowId: null, draft: {} });
    if (window.showToast) window.showToast('success', 'Row Updated', 'User information has been updated successfully');
  };

  const selectedCount = selectedRowIds.size;
  const selectedRows = useMemo(() => tableData.filter(r => selectedRowIds.has(r.id)), [tableData, selectedRowIds]);

  return (
    <div className="advanced-table-container">
      <div className="table-controls">
        <div className="table-controls-left">
          <div className="saved-views">
            <label htmlFor="view-select">Saved Views:</label>
            <select id="view-select" className="view-selector" onChange={(e) => viewApply(e.target.value)} defaultValue="">
              <option value="">Select a view...</option>
              <option value="all-users">All Users</option>
              <option value="active-users">Active Users Only</option>
              <option value="recent-signups">Recent Signups</option>
            </select>
            <button className="btn btn-secondary btn-sm" onClick={() => setSaveViewOpen(true)}>Save View</button>
            <button className="btn btn-ghost btn-sm" onClick={() => window.showToast && window.showToast('info', 'Manage Views', 'Opening view management interface...')}>Manage Views</button>
          </div>

          <div className="column-controls" style={{ position: 'relative' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setPickerOpen(v => !v)}>
              <span className="icon">⚙️</span> Columns
            </button>
            <button className="btn btn-secondary btn-sm" onClick={resetColumns}>
              <span className="icon">🔄</span> Reset
            </button>

            {pickerOpen && (
              <div className="column-picker" id="column-picker" style={{ display: 'block' }}>
                <div className="column-picker-header">
                  <h4>Configure Columns</h4>
                  <button className="close-btn" onClick={() => setPickerOpen(false)}>×</button>
                </div>
                <div className="column-picker-content">
                  {ALL_COLUMNS.map((col) => (
                    <div key={col} className="column-item" data-column={col}>
                      <input
                        type="checkbox"
                        id={`col-${col}`}
                        checked={!!columnVisible[col]}
                        disabled={col === 'select' || col === 'actions'}
                        onChange={(e) => setColumnVisible(prev => ({ ...prev, [col]: e.target.checked }))}
                      />
                      <label htmlFor={`col-${col}`}>{col === 'id' ? 'ID' : col.charAt(0).toUpperCase() + col.slice(1)}</label>
                      <span className="pin-controls">
                        <button onClick={() => pinColumn(col, 'left')} className={`pin-btn ${pinnedLeft.includes(col) ? 'active' : ''}`}>📌 Left</button>
                        <button onClick={() => pinColumn(col, 'none')} className={`pin-btn ${!pinnedLeft.includes(col) && !pinnedRight.includes(col) ? 'active' : ''}`}>None</button>
                        <button onClick={() => pinColumn(col, 'right')} className={`pin-btn ${pinnedRight.includes(col) ? 'active' : ''}`}>📌 Right</button>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="table-controls-right">
          <div className="selection-actions" id="selection-actions" style={{ display: selectedCount > 0 ? 'flex' : 'none' }}>
            <span className="selection-count" id="selection-count">{selectedCount} selected</span>
            <button className="btn btn-primary btn-sm" onClick={() => window.showToast && window.showToast('info', 'Bulk Edit', `Editing ${selectedCount} selected rows`)}>Edit Selected</button>
            <button className="btn btn-secondary btn-sm" onClick={() => exportData('csv', selectedRows)}>Export Selected</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setSelectedRowIds(new Set())}>Clear</button>
          </div>

          <div className="export-controls">
            <button className="btn btn-secondary btn-sm" onClick={() => exportData('csv')}>
              <span className="icon">📄</span> Export CSV
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => exportData('json')}>
              <span className="icon">📋</span> Export JSON
            </button>
          </div>
        </div>
      </div>

      <div className="advanced-table-wrapper">
        <table className="advanced-table" id="advanced-table" style={{ tableLayout: 'fixed' }}>
          <thead>
            <tr className="table-header-row">
              {visibleColumns.map((column, idx) => {
                const isPinnedLeft = pinnedLeft.includes(column);
                const isPinnedRight = pinnedRight.includes(column);
                const isAction = column === 'actions';
                const isSelect = column === 'select';
                const widthPx = (columnWidths[column] ?? 140) + 'px';
                const commonClass = ['table-header'];
                if (!isPinnedLeft && !isPinnedRight && !isSelect && !isAction) commonClass.push('resizable', 'sortable', 'draggable');
                if (isPinnedLeft) commonClass.push('pinned-left');
                if (isPinnedRight) commonClass.push('pinned-right');
                if (sortState.column === column) commonClass.push(sortState.direction === 'asc' ? 'sort-asc' : 'sort-desc');
                return (
                  <th
                    key={column}
                    className={commonClass.join(' ')}
                    data-column={column}
                    data-column-index={idx}
                    draggable={!isPinnedLeft && !isPinnedRight && !isSelect && !isAction}
                    onDragStart={(e) => onDragStart(e, column)}
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={(e) => onDrop(e, column)}
                    onDragEnd={onDragEnd}
                    onClick={() => (!isSelect && !isAction) && onSort(column)}
                    style={{ width: widthPx, minWidth: widthPx, maxWidth: widthPx, display: 'table-cell' }}
                  >
                    {isSelect ? (
                      <div className="header-content">
                        <input type="checkbox" id="select-all" onChange={(e) => toggleAll(e.target.checked)} />
                      </div>
                    ) : (
                      <>
                        <div className="header-content">
                          <span className="header-text">{column === 'id' ? 'ID' : column.charAt(0).toUpperCase() + column.slice(1)}</span>
                        </div>
                        {(!isAction && !isSelect) && (
                          <div className="resize-handle" onMouseDown={(e) => startResize(e, column)} />
                        )}
                      </>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody id="table-body">
            {sortedData.map((row) => (
              <tr key={row.id} className={`table-row${selectedRowIds.has(row.id) ? ' selected' : ''}`} data-id={row.id}>
                {visibleColumns.map((column, idx) => {
                  const isPinnedLeft = pinnedLeft.includes(column);
                  const isPinnedRight = pinnedRight.includes(column);
                  const widthPx = (columnWidths[column] ?? 140) + 'px';
                  const cellCommon = ['table-cell'];
                  if (isPinnedLeft) cellCommon.push('pinned-left');
                  if (isPinnedRight) cellCommon.push('pinned-right');

                  switch (column) {
                    case 'select':
                      return (
                        <td key={column} className={cellCommon.join(' ')} data-column={column} data-column-index={idx} style={{ width: widthPx, minWidth: widthPx, maxWidth: widthPx }}>
                          <input type="checkbox" checked={selectedRowIds.has(row.id)} onChange={(e) => toggleRow(row.id, e.target.checked)} />
                        </td>
                      );
                    case 'status':
                      return (
                        <td key={column} className={cellCommon.join(' ')} data-column={column} data-column-index={idx} style={{ width: widthPx, minWidth: widthPx, maxWidth: widthPx }}>
                          <span className={`status-badge ${row.status.toLowerCase()}`}>{row.status}</span>
                        </td>
                      );
                    case 'actions':
                      return (
                        <td key={column} className={cellCommon.join(' ')} data-column={column} data-column-index={idx} style={{ width: widthPx, minWidth: widthPx, maxWidth: widthPx }}>
                          <div className="action-buttons">
                            <button className="action-btn primary" onClick={() => beginInlineEdit(row)}>Edit</button>
                            <button className="action-btn" onClick={() => setTableData(prev => prev.filter(r => r.id !== row.id))}>Delete</button>
                          </div>
                        </td>
                      );
                    default:
                      return (
                        <td
                          key={column}
                          className={cellCommon.join(' ')}
                          data-column={column}
                          data-column-index={idx}
                          style={{ width: widthPx, minWidth: widthPx, maxWidth: widthPx, cursor: 'text' }}
                          onDoubleClick={() => beginInlineEdit(row)}
                        >
                          {row[column]}
                        </td>
                      );
                  }
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {inlineEdit.open && (
        <div className="inline-edit-modal" id="inline-edit-modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h4>Edit User</h4>
              <button className="close-btn" onClick={() => setInlineEdit({ open: false, rowId: null, draft: {} })}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="edit-name">Name:</label>
                <input type="text" id="edit-name" className="form-control" value={inlineEdit.draft.name || ''} onChange={(e) => setInlineEdit(prev => ({ ...prev, draft: { ...prev.draft, name: e.target.value } }))} />
              </div>
              <div className="form-group">
                <label htmlFor="edit-email">Email:</label>
                <input type="email" id="edit-email" className="form-control" value={inlineEdit.draft.email || ''} onChange={(e) => setInlineEdit(prev => ({ ...prev, draft: { ...prev.draft, email: e.target.value } }))} />
              </div>
              <div className="form-group">
                <label htmlFor="edit-role">Role:</label>
                <select id="edit-role" className="form-control" value={inlineEdit.draft.role || ''} onChange={(e) => setInlineEdit(prev => ({ ...prev, draft: { ...prev.draft, role: e.target.value } }))}>
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                  <option value="User">User</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="edit-status">Status:</label>
                <select id="edit-status" className="form-control" value={inlineEdit.draft.status || ''} onChange={(e) => setInlineEdit(prev => ({ ...prev, draft: { ...prev.draft, status: e.target.value } }))}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={saveInlineEdit}>Save Changes</button>
              <button className="btn btn-secondary" onClick={() => setInlineEdit({ open: false, rowId: null, draft: {} })}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {saveViewOpen && (
        <div className="save-view-modal" id="save-view-modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h4>Save Current View</h4>
              <button className="close-btn" onClick={() => setSaveViewOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="view-name">View Name:</label>
                <input type="text" id="view-name" className="form-control" placeholder="Enter view name..." />
              </div>
              <div className="form-group">
                <label htmlFor="view-description">Description (optional):</label>
                <textarea id="view-description" className="form-control" rows={3} placeholder="Describe this view..."></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => { setSaveViewOpen(false); window.showToast && window.showToast('success', 'View Saved', 'View has been saved'); }}>Save View</button>
              <button className="btn btn-secondary" onClick={() => setSaveViewOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


