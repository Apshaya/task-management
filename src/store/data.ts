import { User } from '../models/user';
import { Task } from '../models/task';

// In-memory data store
class DataStore {
  private users: Map<string, User> = new Map();
  private tasks: Map<string, Task> = new Map();

  constructor() {
    this.seedUsers();
  }

  // Seed hardcoded users
  private seedUsers() {
    const users: User[] = [
      {
        id: '1',
        username: 'john',
        password: 'password123',
        email: 'john@example.com',
      },
      {
        id: '2',
        username: 'jane',
        password: 'password456',
        email: 'jane@example.com',
      },
    ];

    users.forEach((user) => this.users.set(user.id, user));
  }

  // User operations
  findUserByUsername(username: string): User | undefined {
    return Array.from(this.users.values()).find((u) => u.username === username);
  }

  findUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  // Task operations
  addTask(task: Task): Task {
    this.tasks.set(task.id, task);
    return task;
  }

  findTaskById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  findTasksByUserId(userId: string): Task[] {
    return Array.from(this.tasks.values()).filter(
      (t) => t.userId === userId && t.deletedAt === null
    );
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) return undefined;

    const updated = { ...task, ...updates, updatedAt: new Date() };
    this.tasks.set(id, updated);
    return updated;
  }

  softDeleteTask(id: string): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) return undefined;

    const deleted = { ...task, deletedAt: new Date() };
    this.tasks.set(id, deleted);
    return deleted;
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }
}

export const dataStore = new DataStore();