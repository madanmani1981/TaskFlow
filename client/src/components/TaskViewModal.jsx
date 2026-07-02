import { X } from 'lucide-react';
import { formatDisplayDate } from '../utils/date.js';

export default function TaskViewModal({ task, onClose }) {
  if (!task) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="task-view-title">
        <div className="modal-header">
          <h2 id="task-view-title">{task.title}</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close task details">
            <X aria-hidden="true" />
          </button>
        </div>
        <dl className="detail-list">
          <div>
            <dt>Description</dt>
            <dd>{task.description || 'No description'}</dd>
          </div>
          <div>
            <dt>Priority</dt>
            <dd>{task.priority}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{task.status}</dd>
          </div>
          <div>
            <dt>Due Date</dt>
            <dd>{formatDisplayDate(task.dueDate)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
