import { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { getTodayInputValue } from '../utils/date.js';

const blankTask = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  dueDate: getTodayInputValue()
};

export default function TaskForm({ editingTask, onSubmit, onCancel, isSaving }) {
  const [task, setTask] = useState(blankTask);

  useEffect(() => {
    setTask(editingTask || blankTask);
  }, [editingTask]);

  function updateField(field, value) {
    setTask((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(task);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Title
          <input
            value={task.title}
            maxLength="120"
            onChange={(event) => updateField('title', event.target.value)}
            required
          />
        </label>

        <label>
          Due Date
          <input
            type="date"
            value={task.dueDate}
            min={getTodayInputValue()}
            onChange={(event) => updateField('dueDate', event.target.value)}
            required
          />
        </label>

        <label>
          Priority
          <select value={task.priority} onChange={(event) => updateField('priority', event.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <label>
          Status
          <select value={task.status} onChange={(event) => updateField('status', event.target.value)}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
      </div>

      <label>
        Description
        <textarea
          value={task.description}
          maxLength="500"
          rows="4"
          onChange={(event) => updateField('description', event.target.value)}
        />
        <span className="character-count">{task.description.length}/500</span>
      </label>

      <div className="form-actions">
        {editingTask && (
          <button className="secondary-button" type="button" onClick={onCancel}>
            <X aria-hidden="true" />
            Cancel
          </button>
        )}
        <button className="primary-button" type="submit" disabled={isSaving}>
          <Save aria-hidden="true" />
          {editingTask ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}
