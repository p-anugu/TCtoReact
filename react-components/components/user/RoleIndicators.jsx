/*
  RoleIndicators
  - Shows role badges and a simple hierarchy list mirroring original markup.
*/
import React from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function RoleIndicators() {
  return (
    <div className="role-examples">
      <div className="role-demo">
        <h3 className="demo-title">Role Badges</h3>
        <div className="role-badges-grid">
          <div className="role-badge-item">
            <div className="role-badge super-admin"><span className="role-icon">👑</span><span className="role-text">Super Admin</span></div>
            <p className="role-description">Complete system access and control</p>
          </div>
          <div className="role-badge-item">
            <div className="role-badge admin"><span className="role-icon">⚡</span><span className="role-text">Admin</span></div>
            <p className="role-description">Organization-level administration</p>
          </div>
          <div className="role-badge-item">
            <div className="role-badge manager"><span className="role-icon">👔</span><span className="role-text">Manager</span></div>
            <p className="role-description">Team and project management</p>
          </div>
          <div className="role-badge-item">
            <div className="role-badge editor"><span className="role-icon">✏️</span><span className="role-text">Editor</span></div>
            <p className="role-description">Content creation and editing</p>
          </div>
          <div className="role-badge-item">
            <div className="role-badge viewer"><span className="role-icon">👁️</span><span className="role-text">Viewer</span></div>
            <p className="role-description">Read-only access to content</p>
          </div>
          <div className="role-badge-item">
            <div className="role-badge guest"><span className="role-icon">🔗</span><span className="role-text">Guest</span></div>
            <p className="role-description">Limited temporary access</p>
          </div>
        </div>
      </div>

      <div className="role-demo">
        <h3 className="demo-title">Role Hierarchy & Permissions</h3>
        <div className="role-hierarchy">
          <div className="hierarchy-level level-1">
            <div className="hierarchy-role super-admin"><span className="role-icon">👑</span><span className="role-text">Super Admin</span></div>
            <div className="permission-list">
              <span className="permission-item">✅ System Configuration</span>
              <span className="permission-item">✅ User Management</span>
              <span className="permission-item">✅ Billing Management</span>
              <span className="permission-item">✅ All Content Access</span>
            </div>
          </div>
          <div className="hierarchy-level level-2">
            <div className="hierarchy-role admin"><span className="role-icon">⚡</span><span className="role-text">Admin</span></div>
            <div className="permission-list">
              <span className="permission-item">❌ System Configuration</span>
              <span className="permission-item">✅ User Management</span>
              <span className="permission-item">✅ Team Management</span>
              <span className="permission-item">✅ Content Management</span>
            </div>
          </div>
          <div className="hierarchy-level level-3">
            <div className="hierarchy-role manager"><span className="role-icon">👔</span><span className="role-text">Manager</span></div>
            <div className="permission-list">
              <span className="permission-item">❌ User Management</span>
              <span className="permission-item">✅ Team Overview</span>
              <span className="permission-item">✅ Project Management</span>
              <span className="permission-item">✅ Content Editing</span>
            </div>
          </div>
          <div className="hierarchy-level level-4">
            <div className="hierarchy-role editor"><span className="role-icon">✏️</span><span className="role-text">Editor</span></div>
            <div className="permission-list">
              <span className="permission-item">❌ Team Management</span>
              <span className="permission-item">❌ User Management</span>
              <span className="permission-item">✅ Content Creation</span>
              <span className="permission-item">✅ Content Editing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
