import * as taskService from '../services/taskService.js';

export async function listTasks(req, res, next) {
  try {
    const result = await taskService.getTasks(req.user.id, {
      search: req.query.search,
      status: req.query.status,
      priority: req.query.priority
    });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getTask(req, res, next) {
  try {
    const task = await taskService.getTask(req.user.id, Number(req.params.id));
    res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
}

export async function createTask(req, res, next) {
  try {
    const task = await taskService.addTask(req.user.id, req.body);
    res.status(201).json({ message: 'Task created successfully', task });
  } catch (error) {
    next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    const task = await taskService.editTask(req.user.id, Number(req.params.id), req.body);
    res.status(200).json({ message: 'Task updated successfully', task });
  } catch (error) {
    next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    await taskService.removeTask(req.user.id, Number(req.params.id));
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
}
