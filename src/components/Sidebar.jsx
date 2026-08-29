import {
  Activity,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  Building2,
  Users,
  X
} from "lucide-react";

export default function Sidebar({ open, onClose, onAI }) {
  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-mark">EI</div>
        <div className="brand-copy">
          <strong>EmployeeIQ</strong>
          <span>Enterprise HR</span>
        </div>
        <button className="mobile-close" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <nav className="navigation">
        <div className="nav-label">WORKSPACE</div>

        <a className="nav-item active" href="#employees">
          <Users size={18} />
          Employees
        </a>

        <a className="nav-item" href="#organization">
          <Building2 size={18} />
          Organization
        </a>

        <a className="nav-item" href="#attendance">
          <CalendarDays size={18} />
          Leave & attendance
        </a>

        <div className="nav-label">INSIGHTS</div>

        <a className="nav-item" href="#analytics">
          <Activity size={18} />
          Analytics
        </a>

        <button className="nav-item nav-button" onClick={onAI}>
          <Bot size={18} />
          AI Assistant
        </button>
      </nav>

      <div className="sidebar-footer">
        <div className="admin-avatar">GK</div>
        <div>
          <strong>Administrator</strong>
          <span>Admin workspace</span>
        </div>
      </div>
    </aside>
  );
}
