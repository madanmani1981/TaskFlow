import { apiRequest } from './apiClient.js';

export function fetchTasks(token, filters) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    }
  });

  const query = params.toString() ? `?${params.toString()}` : '';
  return apiRequest(`/tasks${query}`, { token });
}

export function createTask(token, task) {
  return apiRequest('/tasks', {
    method: 'POST',
    token,
    body: JSON.stringify(task)
  });
}

export function updateTask(token, taskId, task) {
  return apiRequest(`/tasks/${taskId}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(task)
  });
}

export function deleteTask(token, taskId) {
  return apiRequest(`/tasks/${taskId}`, {
    method: 'DELETE',
    token
  });
}
