import { useEffect, useState } from "react";
import { X } from "lucide-react";

const EMPTY = {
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

export default function EmployeeForm({
  employee,
  editing,
  onClose,
  onSave
}) {
  const [form, setForm] = useState({ ...EMPTY, ...employee });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({ ...EMPTY, ...employee });
  }, [employee]);

  function update(field, value) {
    setForm(current => ({
      ...current,
      [field]: value
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);

    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="overlay center-overlay">
      <div className="employee-modal">
        <div className="modal-header">
          <div>
            <h2>{editing ? "Edit employee" : "Add employee"}</h2>
            <p>
              {editing
                ? "Update the employee's enterprise profile."
                : "Create a complete employee record."}
            </p>
          </div>

          <button className="close-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit}>
          <FormSection title="Identity">
            <Input
              label="Employee code"
              required
              value={form.employeeCode}
              onChange={value => update("employeeCode", value)}
            />
            <Input
              label="First name"
              required
              value={form.firstName}
              onChange={value => update("firstName", value)}
            />
            <Input
              label="Last name"
              required
              value={form.lastName}
              onChange={value => update("lastName", value)}
            />
          </FormSection>

          <FormSection title="Contact">
            <Input
              label="Work email"
              type="email"
              required
              value={form.email}
              onChange={value => update("email", value)}
            />
            <Input
              label="Phone"
              value={form.phone}
              onChange={value => update("phone", value)}
            />
            <Input
              label="Location"
              value={form.location}
              onChange={value => update("location", value)}
            />
          </FormSection>

          <FormSection title="Employment">
            <Input
              label="Job title"
              required
              value={form.jobTitle}
              onChange={value => update("jobTitle", value)}
            />
            <Input
              label="Department"
              required
              value={form.department}
              onChange={value => update("department", value)}
            />
            <Select
              label="Employment type"
              value={form.employmentType}
              options={[
                "FULL_TIME",
                "PART_TIME",
                "CONTRACT",
                "INTERN",
                "TEMPORARY"
              ]}
              onChange={value => update("employmentType", value)}
            />
            <Select
              label="Status"
              value={form.status}
              options={["ACTIVE", "INACTIVE"]}
              onChange={value => update("status", value)}
            />
            <Input
              label="Hire date"
              type="date"
              required
              value={form.hireDate}
              onChange={value => update("hireDate", value)}
            />
            <Input
              label="Manager name"
              value={form.managerName}
              onChange={value => update("managerName", value)}
            />
          </FormSection>

          <FormSection title="Profile & compensation">
            <Input
              label="Skills"
              className="wide-field"
              placeholder="Figma, Leadership, Java, Communication..."
              value={form.skills}
              onChange={value => update("skills", value)}
            />
            <Input
              label="Annual salary"
              type="number"
              min="0"
              value={form.salary}
              onChange={value => update("salary", value)}
            />
          </FormSection>

          <div className="form-footer">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving…"
                : editing
                  ? "Save changes"
                  : "Create employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormSection({ title, children }) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="form-grid">{children}</div>
    </fieldset>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
  min,
  className = ""
}) {
  return (
    <label className={className}>
      <span>
        {label}
        {required && <em>*</em>}
      </span>

      <input
        type={type}
        required={required}
        min={min}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={event => onChange(event.target.value)}
      />
    </label>
  );
}

function Select({ label, value, options, onChange }) {
  return (
    <label>
      <span>{label}</span>

      <select
        value={value ?? ""}
        onChange={event => onChange(event.target.value)}
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option.replaceAll("_", " ")}
          </option>
        ))}
      </select>
    </label>
  );
}
