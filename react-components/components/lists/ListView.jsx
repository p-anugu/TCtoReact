/*
  ListView with Bulk Actions
  - Visual parity depends on global classes in styles/components.css:
    `list-view`, `table-header`, `table-title`, `table-controls`, `search-input`,
    `bulk-actions` (+ `active`), `bulk-action-btn`, `list-item`, `list-item-checkbox`,
    `list-item-avatar`, `list-item-content`, `list-item-title`, `list-item-subtitle`,
    `list-item-meta`, `list-item-date`, `list-item-actions`, `row-checkbox`, `badge` variants,
    and `list-action-btn`.
*/
import React from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

const INITIAL_MEMBERS = [
  { id: 1, initials: 'JD', name: 'John Doe', role: 'Product Manager', email: 'john@thrivecart.com', status: 'Active', date: 'Joined 2 days ago' },
  { id: 2, initials: 'JS', name: 'Jane Smith', role: 'Engineering Lead', email: 'jane@thrivecart.com', status: 'Active', date: 'Joined 1 week ago' },
  { id: 3, initials: 'MJ', name: 'Mike Johnson', role: 'UX Designer', email: 'mike@thrivecart.com', status: 'Pending', date: 'Invited 3 days ago' },
  { id: 4, initials: 'SW', name: 'Sarah Wilson', role: 'Marketing Manager', email: 'sarah@thrivecart.com', status: 'Inactive', date: 'Last seen 2 weeks ago' },
];

function StatusBadge({ status }) {
  const cls = status === 'Active' ? 'badge badge-success' : status === 'Pending' ? 'badge badge-warning' : 'badge badge-info';
  return <span className={cls}>{status}</span>;
}

export default function ListView() {
  const [members] = React.useState(INITIAL_MEMBERS);
  const [selectedIds, setSelectedIds] = React.useState(new Set());
  const [search, setSearch] = React.useState('');

  const filteredMembers = React.useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return members;
    return members.filter(m =>
      m.name.toLowerCase().includes(term) ||
      m.email.toLowerCase().includes(term) ||
      m.role.toLowerCase().includes(term)
    );
  }, [members, search]);

  const toggleMember = (id, checked) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id); else next.delete(id);
    setSelectedIds(next);
  };

  const clearSelection = () => setSelectedIds(new Set());

  const onBulkAction = (action) => {
    const count = selectedIds.size;
    if (count === 0) {
      window.showToast && window.showToast('warning', 'No Selection', 'Please select items first');
      return;
    }
    window.showToast && window.showToast('success', 'Action Complete', `${action} applied to ${count} item(s)`);
    clearSelection();
  };

  const onInvite = () => {
    window.showToast && window.showToast('info', 'Invite Sent', 'Team member invitation has been sent');
  };

  const onEdit = (m) => window.showToast && window.showToast('info', 'Edit Mode', `Editing ${m.name}`);
  const onView = (m) => window.showToast && window.showToast('info', 'View Details', `Viewing ${m.name}`);

  const selectedCount = selectedIds.size;

  return (
    <div className="list-view">
      <div className="table-header">
        <h3 className="table-title">Team Members</h3>
        <div className="table-controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search members..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" onClick={onInvite}>Invite Member</button>
        </div>
      </div>

      <div className={`bulk-actions ${selectedCount > 0 ? 'active' : ''}`} id="list-bulk-actions">
        <span className="selected-count" id="list-selected-count">{selectedCount} members selected</span>
        <button className="bulk-action-btn" onClick={() => onBulkAction('Promote')}>Promote</button>
        <button className="bulk-action-btn" onClick={() => onBulkAction('Deactivate')}>Deactivate</button>
        <button className="bulk-action-btn" onClick={() => onBulkAction('Export')}>Export</button>
        <button className="bulk-action-btn" onClick={clearSelection}>Clear</button>
      </div>

      {filteredMembers.map((m) => {
        const isSelected = selectedIds.has(m.id);
        return (
          <div key={m.id} className={`list-item ${isSelected ? 'selected' : ''}`}>
            <div className="list-item-checkbox">
              <input
                type="checkbox"
                className="row-checkbox"
                checked={isSelected}
                onChange={(e) => toggleMember(m.id, e.target.checked)}
              />
            </div>
            <div className="list-item-avatar">{m.initials}</div>
            <div className="list-item-content">
              <div className="list-item-title">{m.name}</div>
              <div className="list-item-subtitle">{m.role} • {m.email}</div>
            </div>
            <div className="list-item-meta">
              <StatusBadge status={m.status} />
              <div className="list-item-date">{m.date}</div>
            </div>
            <div className="list-item-actions">
              <button className="list-action-btn" onClick={() => onEdit(m)}>Edit</button>
              <button className="list-action-btn" onClick={() => onView(m)}>View</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
