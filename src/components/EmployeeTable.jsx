import {
  ArrowUpDown,
  Edit3,
  MapPin,
  Trash2,
  Users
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

function SortHeader({ label, field, onSort }) {
  return (
    <th onClick={() => onSort(field)}>
      <span>{label}</span>
      <ArrowUpDown size={13} />
    </th>
  );
}

export default function EmployeeTable({
  employees,
  loading,
  onSelect,
  onEdit,
  onDelete,
  onSort
}) {
  return (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <SortHeader label="Employee" field="firstName" onSort={onSort} />
            <SortHeader label="Role" field="jobTitle" onSort={onSort} />
            <SortHeader label="Department" field="department" onSort={onSort} />
            <SortHeader label="Status" field="status" onSort={onSort} />
            <SortHeader label="Location" field="location" onSort={onSort} />
            <SortHeader label="Hire date" field="hireDate" onSort={onSort} />
            <SortHeader label="Salary" field="salary" onSort={onSort} />
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="8">
                <div className="table-state">Loading employees…</div>
              </td>
            </tr>
          ) : employees.length === 0 ? (
            <tr>
              <td colSpan="8">
                <div className="table-state empty-state">
                  <Users size={34} />
                  <strong>No employees found</strong>
                  <span>Try changing your search or filters.</span>
                </div>
              </td>
            </tr>
          ) : (
            employees.map(employee => (
              <tr
                key={employee.id}
                className="employee-row"
                onClick={() => onSelect(employee)}
              >
                <td>
                  <div className="employee-cell">
                    <div className="employee-avatar">
                      {initials(employee)}
                    </div>

                    <div>
                      <strong>
                        {employee.firstName} {employee.lastName}
                      </strong>
                      <span>{employee.employeeCode || "No code"}</span>
                    </div>
                  </div>
                </td>

                <td>
                  <strong className="table-primary">
                    {employee.jobTitle || "—"}
                  </strong>
                  <span className="table-secondary">
                    {(employee.employmentType || "").replaceAll("_", " ")}
                  </span>
                </td>

                <td>{employee.department || "—"}</td>

                <td>
                  <span
                    className={`status-pill ${String(
                      employee.status || ""
                    ).toLowerCase()}`}
                  >
                    {employee.status || "—"}
                  </span>
                </td>

                <td>
                  <span className="location-cell">
                    <MapPin size={13} />
                    {employee.location || "—"}
                  </span>
                </td>

                <td>{employee.hireDate || "—"}</td>
                <td>{money(employee.salary)}</td>

                <td onClick={event => event.stopPropagation()}>
                  <div className="row-actions">
                    <button
                      onClick={() => onEdit(employee)}
                      title="Edit employee"
                    >
                      <Edit3 size={15} />
                    </button>

                    <button
                      className="danger-action"
                      onClick={() => onDelete(employee)}
                      title="Delete employee"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
