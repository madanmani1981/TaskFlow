import { Search, RotateCcw } from 'lucide-react';

export default function FilterBar({ filters, onChange, onReset }) {
  return (
    <section className="toolbar" aria-label="Task filters">
      <label className="search-field">
        <Search aria-hidden="true" />
        <input
          type="search"
          placeholder="Search tasks"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </label>

      <label>
        Status
        <select
          value={filters.status}
          onChange={(event) => onChange({ ...filters, status: event.target.value })}
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </label>

      <label>
        Priority
        <select
          value={filters.priority}
          onChange={(event) => onChange({ ...filters, priority: event.target.value })}
        >
          <option value="">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </label>

      <button className="secondary-button" type="button" onClick={onReset}>
        <RotateCcw aria-hidden="true" />
        Reset
      </button>
    </section>
  );
}
