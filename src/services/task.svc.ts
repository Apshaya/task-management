import { Task, CreateTaskDto, UpdateTaskDto } from '../models/task';
import { dataStore } from '../store/data';
import { randomUUID } from 'crypto';

export class TaskService {
  static createTask(userId: string, dto: CreateTaskDto): Task {
    const task: Task = {
      id: randomUUID(),
      title: dto.title,
      description: dto.description,
      status: dto.status || 'pending',
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    };

    return dataStore.addTask(task);
  }

  static getTasksByUserId(userId: string): Task[] {
    return dataStore.findTasksByUserId(userId);
  }

  static getTaskById(taskId: string, userId: string): Task | null {
    const task = dataStore.findTaskById(taskId);
    
    if (!task || task.deletedAt !== null) {
      return null;
    }

    // Check ownership
    if (task.userId !== userId) {
      throw new Error('FORBIDDEN');
    }

    return task;
  }

  static updateTask(taskId: string, userId: string, dto: UpdateTaskDto): Task | null {
    const task = dataStore.findTaskById(taskId);

    if (!task || task.deletedAt !== null) {
      return null;
    }

    // Check ownership
    if (task.userId !== userId) {
      throw new Error('FORBIDDEN');
    }

    const updated = dataStore.updateTask(taskId, dto);
    return updated || null;
  }

  static deleteTask(taskId: string, userId: string): Task | null {
    const task = dataStore.findTaskById(taskId);

    if (!task || task.deletedAt !== null) {
      return null;
    }

    // Check ownership
    if (task.userId !== userId) {
      throw new Error('FORBIDDEN');
    }

    const deleted = dataStore.softDeleteTask(taskId);
    return deleted || null;
  }
}