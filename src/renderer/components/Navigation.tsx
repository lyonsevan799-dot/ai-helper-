import type { ReactElement } from 'react';

export function Navigation(): ReactElement {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">R</div>
        <span>relay</span>
      </div>

      <div className="nav-label">WORKSPACE</div>
      <div className="nav-item active">◈ Overview</div>
      <div className="nav-item">⌘ Connections</div>
      <div className="nav-item">▣ Computer</div>
      <div className="nav-item">⚙ Settings</div>

      <div className="sidebar-bottom">
        <div className="status-dot" />
        <span>Relay is running</span>
      </div>
    </aside>
  );
}
