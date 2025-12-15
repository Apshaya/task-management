/// <reference path="../types/express.d.ts" />

import { Router, Request, Response } from 'express';
import authenticate from '../middleware/auth';
import { TaskService } from '../services/task.svc';
import { validateRequest, createTaskSchema, updateTaskSchema } from '../utils/validator';
import { CreateTaskDto, UpdateTaskDto } from '../models/task';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /tasks - Get all tasks for authenticated user
router.get('/', (req: Request, res: Response): void => {
  try {
    const tasks = TaskService.getTasksByUserId(req.user!.id);
    res.json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Failed to fetch tasks',
    });
  }
});

// GET /tasks/:id - Get single task by ID
router.get('/:id', (req: Request, res: Response): void => {
  try {
    const task = TaskService.getTaskById(req.params.id, req.user!.id);

    if (!task) {
      res.status(404).json({
        error: 'Not found',
        message: 'Task not found',
      });
      return;
    }

    res.json(task);
  } catch (error) {
    if (error instanceof Error && error.message === 'FORBIDDEN') {
      res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to access this task',
      });
      return;
    }

    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Failed to fetch task',
    });
  }
});

// POST /tasks - Create new task
router.post('/', (req: Request, res: Response): void => {
  try {
    const dto = validateRequest<CreateTaskDto>(createTaskSchema, req.body);
    const task = TaskService.createTask(req.user!.id, dto);

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    res.status(400).json({
      error: 'Bad request',
      message: error instanceof Error ? error.message : 'Validation failed',
    });
  }
});

// PUT /tasks/:id - Update task
router.put('/:id', (req: Request, res: Response): void => {
  try {
    const dto = validateRequest<UpdateTaskDto>(updateTaskSchema, req.body);
    const task = TaskService.updateTask(req.params.id, req.user!.id, dto);

    if (!task) {
      res.status(404).json({
        error: 'Not found',
        message: 'Task not found',
      });
      return;
    }

    res.json({
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'FORBIDDEN') {
      res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to update this task',
      });
      return;
    }

    res.status(400).json({
      error: 'Bad request',
      message: error instanceof Error ? error.message : 'Validation failed',
    });
  }
});

// DELETE /tasks/:id - Soft delete task
router.delete('/:id', (req: Request, res: Response): void => {
  try {
    const task = TaskService.deleteTask(req.params.id, req.user!.id);

    if (!task) {
      res.status(404).json({
        error: 'Not found',
        message: 'Task not found',
      });
      return;
    }

    res.json({
      message: 'Task deleted successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'FORBIDDEN') {
      res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to delete this task',
      });
      return;
    }

    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Failed to delete task',
    });
  }
});

const taskRouter = router;
export default taskRouter;