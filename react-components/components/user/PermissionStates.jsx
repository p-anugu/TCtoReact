/*
  PermissionStates
  - Mirrors original read-only, disabled, and full-access cards.
  - Uses classes: `permission-examples`, `permission-demo`, `permission-card`,
    `permission-header`, `permission-icon`, `permission-info`, `permission-title`,
    `permission-description`, `permission-badge` (+variants), `permission-controls`,
    `button-group`, `disabled-overlay`, and form controls using base styles.
*/
import React, { useState } from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function PermissionStates() {
  const [fullName, setFullName] = useState('Admin User');
  const [fullEmail, setFullEmail] = useState('admin@example.com');

  const toast = (type, title, msg) => window.showToast && window.showToast(type, title, msg);

  return (
    <div className="permission-examples">
      {/* Read-Only Permissions */}
      <div className="permission-demo">
        <h3 className="demo-title">Read-Only Permissions</h3>
        <div className="permission-card read-only">
          <div className="permission-header">
            <div className="permission-icon">👁️</div>
            <div className="permission-info">
              <h4 className="permission-title">View Only Access</h4>
              <p className="permission-description">User can view content but cannot make changes</p>
            </div>
            <div className="permission-badge read-only">Read Only</div>
          </div>
          <div className="permission-controls">
            <div className="form-group">
              <label htmlFor="readonly-name">Name (Read-only)</label>
              <input id="readonly-name" type="text" className="form-control" defaultValue="John Smith" readOnly />
            </div>
            <div className="form-group">
              <label htmlFor="readonly-email">Email (Read-only)</label>
              <input id="readonly-email" type="email" className="form-control" defaultValue="john.smith@example.com" readOnly />
            </div>
            <div className="form-group">
              <label>Actions</label>
              <div className="button-group">
                <button className="btn btn-secondary" disabled>Edit Profile</button>
                <button className="btn btn-secondary" disabled>Delete User</button>
                <button className="btn btn-primary" onClick={() => toast('info','View Details','Opening user details...')}>View Details</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disabled Permissions */}
      <div className="permission-demo">
        <h3 className="demo-title">Disabled Permissions</h3>
        <div className="permission-card disabled">
          <div className="permission-header">
            <div className="permission-icon">🚫</div>
            <div className="permission-info">
              <h4 className="permission-title">Access Disabled</h4>
              <p className="permission-description">User account is temporarily or permanently disabled</p>
            </div>
            <div className="permission-badge disabled">Disabled</div>
          </div>
          <div className="permission-controls disabled-state">
            <div className="form-group">
              <label htmlFor="disabled-name">Name (Disabled)</label>
              <input id="disabled-name" type="text" className="form-control" defaultValue="Jane Doe" disabled />
            </div>
            <div className="form-group">
              <label htmlFor="disabled-email">Email (Disabled)</label>
              <input id="disabled-email" type="email" className="form-control" defaultValue="jane.doe@example.com" disabled />
            </div>
            <div className="form-group">
              <label>Actions</label>
              <div className="button-group">
                <button className="btn btn-secondary" disabled>Edit Profile</button>
                <button className="btn btn-secondary" disabled>Delete User</button>
                <button className="btn btn-secondary" disabled>View Details</button>
              </div>
            </div>
            <div className="disabled-overlay">
              <p>Account access has been disabled</p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Access */}
      <div className="permission-demo">
        <h3 className="demo-title">Full Permissions</h3>
        <div className="permission-card full-access">
          <div className="permission-header">
            <div className="permission-icon">✅</div>
            <div className="permission-info">
              <h4 className="permission-title">Full Access</h4>
              <p className="permission-description">User has complete access to all features and actions</p>
            </div>
            <div className="permission-badge full-access">Full Access</div>
          </div>
          <div className="permission-controls">
            <div className="form-group">
              <label htmlFor="full-name">Name (Editable)</label>
              <input id="full-name" type="text" className="form-control" value={fullName} onChange={(e)=>setFullName(e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="full-email">Email (Editable)</label>
              <input id="full-email" type="email" className="form-control" value={fullEmail} onChange={(e)=>setFullEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Actions</label>
              <div className="button-group">
                <button className="btn btn-primary" onClick={()=>toast('success','Profile Updated','Changes saved successfully')}>Edit Profile</button>
                <button className="btn btn-secondary" onClick={()=>toast('warning','Delete User','This is a demo action')}>Delete User</button>
                <button className="btn btn-secondary" onClick={()=>toast('info','View Details','Opening user details...')}>View Details</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
