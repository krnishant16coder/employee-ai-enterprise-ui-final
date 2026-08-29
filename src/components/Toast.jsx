import { CheckCircle2, X } from "lucide-react";

export default function Toast({ message, onClose }) {
  return (
    <div className="toast">
      <CheckCircle2 size={18} />
      <span>{message}</span>
      <button onClick={onClose}>
        <X size={15} />
      </button>
    </div>
  );
}
