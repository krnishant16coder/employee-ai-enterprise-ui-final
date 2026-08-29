import {
  Activity,
  Building2,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Plus,
  RefreshCw,
  Search,
  Users
} from "lucide-react";
import StatCard from "../components/StatCard";
import EmployeeTable from "../components/EmployeeTable";

const money = value =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value || 0));

export default function Dashboard({
  visibleEmployees,
  filteredCount,
  loading,
  error,
  stats,
  departments,
  query,
  department,
  status,
  page,
  totalPages,
  onQueryChange,
  onDepartmentChange,
  onStatusChange,
  onPageChange,
  onSort,
  onRefresh,
  onAdd,
  onSelect,
  onEdit,
  onDelete
}) {
  return (
    <>
      <section className="page-heading" id="employees">
        <div>
          <p className="eyebrow">WORKFORCE MANAGEMENT</p>
          <h1>Employee directory</h1>
          <p className="subtitle">
            Manage people, roles and organizational information from one
            enterprise workspace.
          </p>
        </div>

        <button className="primary-button" onClick={onAdd}>
          <Plus size={17} />
          Add employee
        </button>
      </section>

      <section className="stats-grid">
        <StatCard
          label="Total employees"
          value={stats.totalEmployees}
          icon={Users}
        />

        <StatCard
          label="Active employees"
          value={stats.activeEmployees}
          icon={Activity}
        />

        <StatCard
          label="Departments"
          value={stats.departments}
          icon={Building2}
        />

        <StatCard
          label="Average salary"
          value={money(stats.averageSalary)}
          icon={DollarSign}
        />
      </section>

      {error && (
        <div className="error-banner">
          <strong>Unable to load data.</strong>
          <span>{error}</span>
          <button onClick={onRefresh}>Retry</button>
        </div>
      )}

      <section className="employee-panel">
        <div className="toolbar">
          <div className="search-field">
            <Search size={17} />
            <input
              value={query}
              onChange={event => onQueryChange(event.target.value)}
              placeholder="Search employees, roles, departments..."
            />
          </div>

          <select
            value={department}
            onChange={event => onDepartmentChange(event.target.value)}
          >
            <option value="ALL">All departments</option>
            {departments.map(item => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={event => onStatusChange(event.target.value)}
          >
            <option value="ALL">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <button
            className="refresh-button"
            onClick={onRefresh}
            title="Refresh employee data"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        <EmployeeTable
          employees={visibleEmployees}
          loading={loading}
          onSelect={onSelect}
          onEdit={onEdit}
          onDelete={onDelete}
          onSort={onSort}
        />

        <div className="pagination">
          <span>
            Showing {filteredCount === 0 ? 0 : `${(page - 1) * 8 + 1}–${Math.min(page * 8, filteredCount)}`}{" "}
            of {filteredCount}
          </span>

          <div className="pagination-controls">
            <button
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              <ChevronLeft size={16} />
            </button>

            <strong>
              {page} / {totalPages}
            </strong>

            <button
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
