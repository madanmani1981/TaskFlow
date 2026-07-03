import { X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  return (
    <div className={`toast toast-${toast.type || 'success'}`} role="status">
      <span>{toast.message}</span>
      <button className="icon-button" type="button" onClick={onClose} aria-label="Dismiss notification">
        <X aria-hidden="true" />
      </button>
    </div>
  );
}
