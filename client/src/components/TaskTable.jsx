import { CheckCircle2, Edit, Eye, Trash2 } from 'lucide-react';
import { formatDisplayDate } from '../utils/date.js';

export default function TaskTable({ tasks, onEdit, onDelete, onView, onComplete }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks match the current criteria.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Due Date</th>
            <th className="actions-column">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>
                <strong>{task.title}</strong>
                <span>{task.description || 'No description'}</span>
              </td>
              <td>
                <span className={`pill priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
              </td>
              <td>
                <span className={`pill status-${task.status.toLowerCase().replaceAll(' ', '-')}`}>
                  {task.status}
                </span>
              </td>
              <td>{formatDisplayDate(task.dueDate)}</td>
              <td>
                <div className="row-actions">
                  <button className="icon-button" type="button" onClick={() => onView(task)} aria-label={`View ${task.title}`}>
                    <Eye aria-hidden="true" />
                  </button>
                  <button className="icon-button" type="button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}>
                    <Edit aria-hidden="true" />
                  </button>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onComplete(task)}
                    disabled={task.status === 'Completed'}
                    aria-label={`Mark ${task.title} complete`}
                  >
                    <CheckCircle2 aria-hidden="true" />
                  </button>
                  <button className="icon-button danger-icon" type="button" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}>
                    <Trash2 aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
