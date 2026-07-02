import { Trash2, X } from 'lucide-react';

export default function ConfirmDialog({ task, onCancel, onConfirm }) {
  if (!task) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <div className="modal-header">
          <h2 id="delete-title">Delete Task</h2>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Close dialog">
            <X aria-hidden="true" />
          </button>
        </div>
        <p>
          Delete <strong>{task.title}</strong>? This action cannot be undone.
        </p>
        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="danger-button" type="button" onClick={onConfirm}>
            <Trash2 aria-hidden="true" />
            Delete
          </button>
        </div>
      </section>
    </div>
  );
}
