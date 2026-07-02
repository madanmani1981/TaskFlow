import { all, get, run } from '../database/connection.js';

const taskColumns = `
  id,
  user_id AS userId,
  title,
  description,
  priority,
  status,
  due_date AS dueDate,
  created_at AS createdAt,
  updated_at AS updatedAt
`;

export function findTasks(userId, filters) {
  const clauses = ['user_id = ?'];
  const params = [userId];

  if (filters.search) {
    clauses.push('(LOWER(title) LIKE ? OR LOWER(description) LIKE ?)');
    const searchTerm = `%${filters.search.toLowerCase()}%`;
    params.push(searchTerm, searchTerm);
  }

  if (filters.status) {
    clauses.push('status = ?');
    params.push(filters.status);
  }

  if (filters.priority) {
    clauses.push('priority = ?');
    params.push(filters.priority);
  }

  return all(
    `SELECT ${taskColumns} FROM tasks WHERE ${clauses.join(' AND ')} ORDER BY due_date ASC, created_at DESC`,
    params
  );
}

export function findTaskById(userId, taskId) {
  return get(`SELECT ${taskColumns} FROM tasks WHERE id = ? AND user_id = ?`, [taskId, userId]);
}

export function findTaskByTitle(userId, title, excludedTaskId = null) {
  const params = [userId, title.toLowerCase()];
  let sql = 'SELECT id FROM tasks WHERE user_id = ? AND LOWER(title) = ?';

  if (excludedTaskId) {
    sql += ' AND id != ?';
    params.push(excludedTaskId);
  }

  return get(sql, params);
}

export function createTask(userId, task) {
  return run(
    `INSERT INTO tasks (user_id, title, description, priority, status, due_date)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [userId, task.title, task.description, task.priority, task.status, task.dueDate]
  );
}

export function updateTask(userId, taskId, task) {
  return run(
    `UPDATE tasks
     SET title = ?, description = ?, priority = ?, status = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND user_id = ?`,
    [task.title, task.description, task.priority, task.status, task.dueDate, taskId, userId]
  );
}

export function deleteTask(userId, taskId) {
  return run('DELETE FROM tasks WHERE id = ? AND user_id = ?', [taskId, userId]);
}
