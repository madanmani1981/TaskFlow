import { useEffect, useState } from 'react';
import Alert from '../components/Alert.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FilterBar from '../components/FilterBar.jsx';
import StatsCard from '../components/StatsCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskTable from '../components/TaskTable.jsx';
import TaskViewModal from '../components/TaskViewModal.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { createTask, deleteTask, fetchTasks, updateTask } from '../services/taskService.js';

const emptySummary = { total: 0, pending: 0, completed: 0, highPriority: 0 };
const emptyFilters = { search: '', status: '', priority: '' };

export default function Dashboard() {
  const { auth } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState(emptySummary);
  const [filters, setFilters] = useState(emptyFilters);
  const [editingTask, setEditingTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  async function loadTasks(nextFilters = filters) {
    const result = await fetchTasks(auth.token, nextFilters);
    setTasks(result.tasks);
    setSummary(result.summary);
  }

  useEffect(() => {
    loadTasks().catch((requestError) => setError({ message: requestError.message, details: requestError.details }));
  }, [filters.search, filters.status, filters.priority]);

  async function handleSubmit(task) {
    setError(null);
    setNotice(null);
    setIsSaving(true);

    try {
      if (editingTask) {
        await updateTask(auth.token, editingTask.id, task);
        setNotice('Task updated successfully');
      } else {
        await createTask(auth.token, task);
        setNotice('Task created successfully');
      }

      setEditingTask(null);
      await loadTasks();
    } catch (requestError) {
      setError({ message: requestError.message, details: requestError.details });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleComplete(task) {
    setError(null);
    setNotice(null);

    try {
      await updateTask(auth.token, task.id, { ...task, status: 'Completed' });
      setNotice('Task marked completed');
      await loadTasks();
    } catch (requestError) {
      setError({ message: requestError.message, details: requestError.details });
    }
  }

  async function handleDelete() {
    setError(null);
    setNotice(null);

    try {
      await deleteTask(auth.token, deletingTask.id);
      setNotice('Task deleted successfully');
      setDeletingTask(null);
      await loadTasks();
    } catch (requestError) {
      setError({ message: requestError.message, details: requestError.details });
    }
  }

  function updateFilters(nextFilters) {
    setFilters(nextFilters);
  }

  return (
    <main className="dashboard">
      <section className="dashboard-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome, {auth.user.firstName}</h1>
          <p className="dashboard-subtitle">
            {auth.user.username} · {auth.user.email}
          </p>
        </div>
        <div className="stats-grid" aria-label="Task summary">
          <StatsCard label="Total Tasks" value={summary.total} tone="total" />
          <StatsCard label="Pending" value={summary.pending} tone="pending" />
          <StatsCard label="Completed" value={summary.completed} tone="completed" />
          <StatsCard label="High Priority" value={summary.highPriority} tone="high" />
        </div>
      </section>

      <Alert type="success" message={notice} />
      <Alert type="error" message={error?.message} details={error?.details || []} />

      <section className="work-area">
        <div className="form-panel">
          <h2>{editingTask ? 'Edit Task' : 'Create Task'}</h2>
          <TaskForm
            editingTask={editingTask}
            onSubmit={handleSubmit}
            onCancel={() => setEditingTask(null)}
            isSaving={isSaving}
          />
        </div>

        <div className="list-panel">
          <FilterBar filters={filters} onChange={updateFilters} onReset={() => setFilters(emptyFilters)} />
          <TaskTable
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={setDeletingTask}
            onView={setViewingTask}
            onComplete={handleComplete}
          />
        </div>
      </section>

      <TaskViewModal task={viewingTask} onClose={() => setViewingTask(null)} />
      <ConfirmDialog task={deletingTask} onCancel={() => setDeletingTask(null)} onConfirm={handleDelete} />
    </main>
  );
}
