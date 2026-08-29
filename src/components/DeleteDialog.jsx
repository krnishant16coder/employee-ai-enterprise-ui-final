import { AlertTriangle } from "lucide-react";

export default function DeleteDialog({
  employee,
  onCancel,
  onConfirm
}) {
  return (
    <div className="overlay center-overlay">
      <div className="delete-dialog">
        <div className="delete-icon">
          <AlertTriangle size={21} />
        </div>

        <h2>Delete employee?</h2>

        <p>
          This will permanently remove{" "}
          <strong>
            {employee.firstName} {employee.lastName}
          </strong>{" "}
          from the employee directory.
        </p>

        <div className="dialog-actions">
          <button className="secondary-button" onClick={onCancel}>
            Cancel
          </button>

          <button className="delete-button" onClick={onConfirm}>
            Delete employee
          </button>
        </div>
      </div>
    </div>
  );
}
