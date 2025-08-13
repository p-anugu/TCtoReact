import React, { useState } from 'react';

function Node({ label, icon, badge, children: nested }) {
  const [open, setOpen] = useState(!!nested);
  const hasChildren = Array.isArray(nested) && nested.length > 0;
  return (
    <div className={`tree-node ${hasChildren ? 'tree-node-expandable' : ''} ${open ? 'expanded' : ''}`}>
      <div className="tree-node-content" onClick={() => hasChildren && setOpen((v) => !v)}>
        {hasChildren && <span className="tree-expand-icon">{open ? '▼' : '▶'}</span>}
        <span className="tree-icon">{icon || '📄'}</span>
        <span className="tree-label">{label}</span>
        {badge && <span className="tree-badge">{badge}</span>}
      </div>
      {hasChildren && (
        <div className="tree-children" style={{ display: open ? 'block' : 'none' }}>
          {nested}
        </div>
      )}
    </div>
  );
}

export default function TreeView() {
  return (
    <div className="tree-view-demo" style={{ display: 'grid', gap: 'var(--space-6)' }}>
      <section className="tree-section">
        <h3>File System Tree</h3>
        <div className="tree-view">
          <Node label="Project Root" icon="📁" badge="24 items">
            <Node label="src" icon="📁" badge="12 items">
              <Node label="components" icon="📁">
                <Node label="Button.tsx" icon="📄" />
                <Node label="Modal.tsx" icon="📄" />
                <Node label="Form.tsx" icon="📄" />
              </Node>
              <Node label="utils" icon="📁">
                <Node label="helpers.ts" icon="🔧" />
                <Node label="api.ts" icon="🔧" />
              </Node>
              <Node label="index.tsx" icon="📄" />
            </Node>
            <Node label="public" icon="📁">
              <Node label="logo.png" icon="🖼️" />
              <Node label="index.html" icon="🌐" />
            </Node>
            <Node label="package.json" icon="📋" />
            <Node label="README.md" icon="📝" />
          </Node>
        </div>
      </section>

      <section className="tree-section">
        <h3>Organization Structure</h3>
        <div className="tree-view tree-view-org">
          <Node label="ThriveCart Inc." icon="🏢" badge="CEO">
            <Node label="Engineering" icon="👥" badge="VP Engineering">
              <Node label="Frontend Team" icon="💻" badge="Team Lead">
                <Node label="Alice Johnson" icon="👨‍💻" />
                <Node label="Bob Smith" icon="👩‍💻" />
              </Node>
              <Node label="Backend Team" icon="⚙️" badge="Team Lead">
                <Node label="Carol Davis" icon="👨‍💻" />
                <Node label="David Wilson" icon="👩‍💻" />
              </Node>
            </Node>
            <Node label="Design" icon="🎨" badge="Design Director">
              <Node label="Emma Brown" icon="🎨" />
              <Node label="Frank Miller" icon="🖌️" />
            </Node>
            <Node label="Marketing" icon="📈" badge="Marketing Director">
              <Node label="Grace Lee" icon="📝" />
              <Node label="Henry Taylor" icon="📱" />
            </Node>
          </Node>
        </div>
      </section>
    </div>
  );
}


