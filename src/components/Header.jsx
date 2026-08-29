import { Bot, Menu, RefreshCw, Search } from "lucide-react";

export default function Header({ onMenu, onRefresh, onAI }) {
  return (
    <header className="top-header">
      <button className="menu-button" onClick={onMenu} aria-label="Open menu">
        <Menu size={21} />
      </button>

      <div className="workspace-search">
        <Search size={17} />
        <span>Search workspace</span>
        <kbd>Ctrl K</kbd>
      </div>

      <div className="header-actions">
        <button className="ai-button" onClick={onAI}>
          <Bot size={17} />
          Ask AI
        </button>

        <button
          className="header-icon-button"
          onClick={onRefresh}
          title="Refresh"
        >
          <RefreshCw size={17} />
        </button>

        <div className="header-avatar">GK</div>
      </div>
    </header>
  );
}
