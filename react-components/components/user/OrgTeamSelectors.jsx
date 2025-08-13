/*
  Org & Team Selectors (demo)
  - Mirrors original visuals using classes: `team-selector-examples`, `selector-demo`,
    Organization: `org-selector-container`, `current-org`, `org-avatar`, `org-info`, `org-name`, `org-plan`,
    `org-selector-btn`, `selector-arrow`, `org-dropdown`, `org-search`, `org-list`, `org-item`, `org-details`, `org-status`, `org-actions`.
    Team: `team-breadcrumb`, `breadcrumb-item`, `breadcrumb-separator`, `team-grid`, `team-card`, `team-header`, `team-icon`, `team-info`, `team-name`, `team-description`, `team-status`, `team-stats`, `stat`, `stat-value`, `stat-label`.
*/
import React, { useMemo, useState } from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

const ORGS = [
  { id: 'thrivecart', name: 'ThriveCart Inc.', role: 'Owner', plan: 'Enterprise Plan', color: '#00C8C8' },
  { id: 'acme', name: 'Acme Corporation', role: 'Admin', plan: 'Pro Plan', color: '#3380FF' },
  { id: 'startup', name: 'Startup Inc.', role: 'Member', plan: 'Basic Plan', color: '#10B981' },
];

function OrgAvatar({ size = 40, color = '#00C8C8', initials = 'TC' }) {
  // Simple inline SVG avatar to mimic original
  const svg = encodeURIComponent(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" rx="8" fill="${color}"/><text x="50%" y="66%" text-anchor="middle" font-family="Arial" font-size="${size/2.5}" font-weight="bold" fill="white">${initials}</text></svg>`
  );
  return <img alt={initials} src={`data:image/svg+xml;charset=utf-8,${svg}`} />;
}

export default function OrgTeamSelectors() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [currentOrgId, setCurrentOrgId] = useState('thrivecart');
  const currentOrg = useMemo(() => ORGS.find(o => o.id === currentOrgId) || ORGS[0], [currentOrgId]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return ORGS.filter(o => o.name.toLowerCase().includes(term) || o.role.toLowerCase().includes(term));
  }, [search]);

  const [team, setTeam] = useState('Engineering');

  const switchOrg = (id) => {
    setCurrentOrgId(id);
    setOpen(false);
    if (window.showToast) window.showToast('success', 'Organization Switched', `Switched to ${ORGS.find(o=>o.id===id)?.name}`);
  };

  return (
    <div className="team-selector-examples">
      {/* Organization Selector */}
      <div className="selector-demo">
        <h3 className="demo-title">Organization Selector</h3>
        <div className="org-selector-container">
          <div className="current-org" onClick={() => setOpen(o => !o)}>
            <div className="org-avatar"><OrgAvatar /></div>
            <div className="org-info">
              <h4 className="org-name">{currentOrg.name}</h4>
              <p className="org-plan">{currentOrg.plan}</p>
            </div>
            <button className="org-selector-btn" aria-label="Toggle organizations">
              <span className="selector-arrow" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>▼</span>
            </button>
          </div>

          {open && (
            <div className="org-dropdown" id="org-dropdown">
              <div className="org-search">
                <input className="search-input" type="text" placeholder="Search organizations..." value={search} onChange={(e)=>setSearch(e.target.value)} />
              </div>
              <div className="org-list">
                {filtered.map(o => (
                  <div key={o.id} className={`org-item ${o.id === currentOrgId ? 'active' : ''}`} onClick={()=>switchOrg(o.id)}>
                    <div className="org-avatar small"><OrgAvatar size={32} color={o.color} initials={o.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()} /></div>
                    <div className="org-details">
                      <span className="org-name">{o.name}</span>
                      <span className="org-role">{o.role}</span>
                    </div>
                    {o.id === currentOrgId && <span className="org-status current">Current</span>}
                  </div>
                ))}
              </div>
              <div className="org-actions">
                <button className="btn btn-ghost btn-sm" onClick={()=>window.showToast && window.showToast('info','Create Organization','Opening organization creation form...')}>+ Create Organization</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Team Selector */}
      <div className="selector-demo">
        <h3 className="demo-title">Team Selector</h3>
        <div className="team-selector-container">
          <div className="team-breadcrumb">
            <span className="breadcrumb-item">{currentOrg.name}</span>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-item current">{team} Team</span>
          </div>
          <div className="team-grid">
            {[
              { name: 'Engineering', icon: '👨‍💻', stats: [{ label: 'Members', value: 12 }, { label: 'Projects', value: 4 }] },
              { name: 'Marketing', icon: '📊', stats: [{ label: 'Members', value: 8 }, { label: 'Campaigns', value: 6 }] },
              { name: 'Sales', icon: '💼', stats: [{ label: 'Members', value: 6 }, { label: 'Deals', value: 15 }] },
              { name: 'Support', icon: '🎧', stats: [{ label: 'Members', value: 10 }, { label: 'Satisfaction', value: '95%' }] }
            ].map(({ name, icon, stats }) => (
              <div key={name} className={`team-card ${team === name ? 'active' : ''}`} onClick={() => { setTeam(name); window.showToast && window.showToast('success','Team Selected',`Switched to ${name} team`); }}>
                <div className="team-header">
                  <div className="team-icon">{icon}</div>
                  <div className="team-info">
                    <h4 className="team-name">{name}</h4>
                    <p className="team-description">{name === 'Engineering' ? 'Development and technical operations' : name === 'Marketing' ? 'Brand and growth initiatives' : name === 'Sales' ? 'Revenue and customer acquisition' : 'Customer success and assistance'}</p>
                  </div>
                  {team === name && <div className="team-status active">Current</div>}
                </div>
                <div className="team-stats">
                  {stats.map(s => (
                    <div key={s.label} className="stat">
                      <span className="stat-value">{s.value}</span>
                      <span className="stat-label">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
