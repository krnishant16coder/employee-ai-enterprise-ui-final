import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import EmployeeProfile from "./components/EmployeeProfile";
import EmployeeForm from "./components/EmployeeForm";
import DeleteDialog from "./components/DeleteDialog";
import AIChat from "./components/AIChat";
import Toast from "./components/Toast";
import { employeeApi } from "./services/api";

const EMPTY_EMPLOYEE = {
  employeeCode: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  jobTitle: "",
  department: "",
  employmentType: "FULL_TIME",
  status: "ACTIVE",
  hireDate: "",
  location: "",
  managerName: "",
  skills: "",
  salary: ""
};

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [sort, setSort] = useState({ key: "firstName", direction: "asc" });
  const [page, setPage] = useState(1);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formEmployee, setFormEmployee] = useState(null);
  const [deleteEmployee, setDeleteEmployee] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");

  const pageSize = 8;

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [employeeResponse, summaryResponse] = await Promise.all([
        employeeApi.getAll(),
        employeeApi.getSummary()
      ]);

      setEmployees(Array.isArray(employeeResponse.data) ? employeeResponse.data : []);
      setSummary(summaryResponse.data || {});
    } catch (err) {
      setError(err.message || "Unable to load employee data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const departments = useMemo(
    () =>
      [...new Set(
        employees
          .map(employee => employee.department)
          .filter(Boolean)
      )].sort(),
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    const text = query.trim().toLowerCase();

    return [...employees]
      .filter(employee => {
        if (department !== "ALL" && employee.department !== department) return false;
        if (status !== "ALL" && employee.status !== status) return false;

        if (!text) return true;

        return [
          employee.employeeCode,
          employee.firstName,
          employee.lastName,
          employee.email,
          employee.phone,
          employee.jobTitle,
          employee.department,
          employee.location,
          employee.managerName
        ].some(value =>
          String(value ?? "").toLowerCase().includes(text)
        );
      })
      .sort((a, b) => {
        const left = String(a[sort.key] ?? "").toLowerCase();
        const right = String(b[sort.key] ?? "").toLowerCase();

        if (left === right) return 0;

        const result = left > right ? 1 : -1;
        return sort.direction === "asc" ? result : -result;
      });
  }, [employees, query, department, status, sort]);

  useEffect(() => {
    setPage(1);
  }, [query, department, status]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / pageSize)
  );

  const visibleEmployees = filteredEmployees.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  function handleSort(key) {
    setSort(current => ({
      key,
      direction:
        current.key === key && current.direction === "asc"
          ? "desc"
          : "asc"
    }));
  }

  async function handleSave(formData) {
    try {
      const payload = {
        ...formData,
        salary:
          formData.salary === "" || formData.salary === null
            ? null
            : Number(formData.salary)
      };

      if (formEmployee?.id) {
        await employeeApi.update(formEmployee.id, payload);
        setToast("Employee updated successfully.");
      } else {
        await employeeApi.create(payload);
        setToast("Employee created successfully.");
      }

      setFormEmployee(null);
      await loadData();
    } catch (err) {
      setToast(`Error: ${err.message}`);
    }
  }

  async function handleDelete() {
    if (!deleteEmployee?.id) return;

    try {
      await employeeApi.remove(deleteEmployee.id);
      setDeleteEmployee(null);
      setSelectedEmployee(null);
      setToast("Employee deleted successfully.");
      await loadData();
    } catch (err) {
      setToast(`Error: ${err.message}`);
    }
  }

  const stats = {
    totalEmployees:
      summary.totalEmployees ??
      summary.totalEmployee ??
      employees.length,

    activeEmployees:
      summary.activeEmployees ??
      employees.filter(employee => employee.status === "ACTIVE").length,

    departments:
      summary.totalDepartments ??
      summary.departments ??
      departments.length,

    averageSalary:
      summary.averageSalary ??
      summary.avgSalary ??
      (employees.length
        ? employees.reduce(
            (total, employee) => total + Number(employee.salary || 0),
            0
          ) / employees.length
        : 0)
  };

  return (
    <div className="app-shell">
      <Sidebar
        open={mobileMenu}
        onClose={() => setMobileMenu(false)}
        onAI={() => {
          setMobileMenu(false);
          setAiOpen(true);
        }}
      />

      <main className="main-content">
        <Header
          onMenu={() => setMobileMenu(true)}
          onRefresh={loadData}
          onAI={() => setAiOpen(true)}
        />

        <Dashboard
          employees={employees}
          visibleEmployees={visibleEmployees}
          filteredCount={filteredEmployees.length}
          loading={loading}
          error={error}
          stats={stats}
          departments={departments}
          query={query}
          department={department}
          status={status}
          page={page}
          totalPages={totalPages}
          onQueryChange={setQuery}
          onDepartmentChange={setDepartment}
          onStatusChange={setStatus}
          onPageChange={setPage}
          onSort={handleSort}
          sort={sort}
          onRefresh={loadData}
          onAdd={() => setFormEmployee({ ...EMPTY_EMPLOYEE })}
          onSelect={setSelectedEmployee}
          onEdit={employee => setFormEmployee(employee)}
          onDelete={setDeleteEmployee}
        />
      </main>

      {selectedEmployee && (
        <EmployeeProfile
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onEdit={() => {
            setFormEmployee(selectedEmployee);
            setSelectedEmployee(null);
          }}
          onDelete={() => setDeleteEmployee(selectedEmployee)}
        />
      )}

      {formEmployee && (
        <EmployeeForm
          employee={formEmployee}
          editing={Boolean(formEmployee.id)}
          onClose={() => setFormEmployee(null)}
          onSave={handleSave}
        />
      )}

      {deleteEmployee && (
        <DeleteDialog
          employee={deleteEmployee}
          onCancel={() => setDeleteEmployee(null)}
          onConfirm={handleDelete}
        />
      )}

      {aiOpen && <AIChat onClose={() => setAiOpen(false)} />}

      {toast && <Toast message={toast} onClose={() => setToast("")} />}
    </div>
  );
}
