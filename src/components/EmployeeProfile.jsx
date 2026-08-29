import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  DollarSign,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  Users,
  X
} from "lucide-react";

const money = value =>
  value === null || value === undefined || value === ""
    ? "—"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }).format(Number(value));

const initials = employee =>
  `${employee?.firstName?.[0] || ""}${employee?.lastName?.[0] || ""}`
    .toUpperCase() || "?";

export default function EmployeeProfile({
  employee,
  onClose,
  onEdit,
  onDelete
}) {
  const fields = [
    ["Employee code", employee.employeeCode, UserRound],
    ["Work email", employee.email, Mail],
    ["Phone", employee.phone, Phone],
    ["Job title", employee.jobTitle, BriefcaseBusiness],
    ["Department", employee.department, Building2],
    [
      "Employment type",
      employee.employmentType?.replaceAll("_", " "),
      Users
    ],
    ["Status", employee.status, ShieldCheck],
    ["Hire date", employee.hireDate, CalendarDays],
    ["Location", employee.location, MapPin],
    ["Manager", employee.managerName, UserRound],
    ["Salary", money(employee.salary), DollarSign]
  ];

  const skills = String(employee.skills || "")
    .split(",")
    .map(skill => skill.trim())
    .filter(Boolean);

  return (
    <div className="overlay profile-overlay">
      <aside className="profile-drawer">
        <div className="drawer-header">
          <span>Employee profile</span>
          <button className="close-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="profile-hero">
          <div className="large-avatar">{initials(employee)}</div>

          <div className="profile-title">
            <h2>
              {employee.firstName} {employee.lastName}
            </h2>
            <p>
              {employee.jobTitle || "Employee"} ·{" "}
              {employee.department || "Unassigned"}
            </p>

            <span
              className={`status-pill ${String(
                employee.status || ""
              ).toLowerCase()}`}
            >
              {employee.status || "UNKNOWN"}
            </span>
          </div>
        </div>

        <div className="profile-content">
          <section>
            <h3>Employee information</h3>

            <div className="detail-grid">
              {fields.map(([label, value, Icon]) => (
                <div className="detail-item" key={label}>
                  <Icon size={16} />

                  <div>
                    <span>{label}</span>
                    <strong>{value || "—"}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3>Skills & expertise</h3>

            <div className="skills-list">
              {skills.length ? (
                skills.map(skill => <span key={skill}>{skill}</span>)
              ) : (
                <span>No skills listed</span>
              )}
            </div>
          </section>
        </div>

        <div className="drawer-footer">
          <button className="secondary-button" onClick={onDelete}>
            Delete
          </button>

          <button className="primary-button" onClick={onEdit}>
            Edit employee
          </button>
        </div>
      </aside>
    </div>
  );
}
