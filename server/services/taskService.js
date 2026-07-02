import {
  createTask,
  deleteTask,
  findTaskById,
  findTaskByTitle,
  findTasks,
  updateTask
} from '../models/taskModel.js';
import { HttpError } from '../utils/httpError.js';
import { isPastDate } from '../utils/date.js';

const allowedPriorities = ['Low', 'Medium', 'High'];
const allowedStatuses = ['Pending', 'In Progress', 'Completed'];
const maxDescriptionLength = 500;

function validateTaskPayload(payload) {
  const errors = [];
  const task = {
    title: String(payload.title || '').trim(),
    description: String(payload.description || '').trim(),
    priority: payload.priority || 'Medium',
    status: payload.status || 'Pending',
    dueDate: payload.dueDate
  };

  if (!task.title) {
    errors.push('Title is required');
  }

  if (task.description.length > maxDescriptionLength) {
    errors.push(`Description must be ${maxDescriptionLength} characters or fewer`);
  }

  if (!allowedPriorities.includes(task.priority)) {
    errors.push('Priority must be Low, Medium, or High');
  }

  if (!allowedStatuses.includes(task.status)) {
    errors.push('Status must be Pending, In Progress, or Completed');
  }

  if (!task.dueDate) {
    errors.push('Due date is required');
  } else if (isPastDate(task.dueDate)) {
    errors.push('Due date cannot be in the past');
  }

  if (errors.length > 0) {
    throw new HttpError(400, 'Task validation failed', errors);
  }

  return task;
}

function buildSummary(tasks) {
  return {
    total: tasks.length,
    pending: tasks.filter((task) => task.status === 'Pending').length,
    completed: tasks.filter((task) => task.status === 'Completed').length,
    highPriority: tasks.filter((task) => task.priority === 'High').length
  };
}

export async function getTasks(userId, filters) {
  const tasks = await findTasks(userId, filters);
  return { tasks, summary: buildSummary(tasks) };
}

export async function getTask(userId, taskId) {
  const task = await findTaskById(userId, taskId);
  if (!task) {
    throw new HttpError(404, 'Task not found');
  }
  return task;
}

export async function addTask(userId, payload) {
  const task = validateTaskPayload(payload);
  const duplicate = await findTaskByTitle(userId, task.title);

  if (duplicate) {
    throw new HttpError(409, 'Task title already exists');
  }

  const result = await createTask(userId, task);
  return getTask(userId, result.id);
}

export async function editTask(userId, taskId, payload) {
  await getTask(userId, taskId);
  const task = validateTaskPayload(payload);
  const duplicate = await findTaskByTitle(userId, task.title, taskId);

  if (duplicate) {
    throw new HttpError(409, 'Task title already exists');
  }

  await updateTask(userId, taskId, task);
  return getTask(userId, taskId);
}

export async function removeTask(userId, taskId) {
  await getTask(userId, taskId);
  await deleteTask(userId, taskId);
}
