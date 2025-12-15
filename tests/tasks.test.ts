import request from 'supertest';
import app from '../src/app';

describe('Tasks API', () => {
  let token1: string;
  let token2: string;
  let taskId: string;

  beforeAll(async () => {
    // Login as user 1
    const res1 = await request(app)
      .post('/api/auth/login')
      .send({ username: 'john', password: 'password123' });
    token1 = res1.body.token;

    // Login as user 2
    const res2 = await request(app)
      .post('/api/auth/login')
      .send({ username: 'jane', password: 'password456' });
    token2 = res2.body.token;
  });

  describe('POST /api/tasks', () => {
    it('should create a task with valid data', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token1}`)
        .send({
          title: 'Test Task',
          description: 'Test Description',
          status: 'pending',
        });

      expect(res.status).toBe(201);
      expect(res.body.task).toHaveProperty('id');
      expect(res.body.task.title).toBe('Test Task');
      taskId = res.body.task.id;
    });

    it('should reject request without token', async () => {
      const res = await request(app).post('/api/tasks').send({
        title: 'Test Task',
        description: 'Test Description',
      });

      expect(res.status).toBe(401);
    });

    it('should reject invalid data', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token1}`)
        .send({
          title: '',
          description: 'Test Description',
        });

      expect(res.status).toBe(400);
    });

    it('should reject invalid status', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token1}`)
        .send({
          title: 'Test',
          description: 'Test',
          status: 'invalid',
        });

      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/tasks', () => {
    it('should get all tasks for authenticated user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${token1}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('tasks');
      expect(Array.isArray(res.body.tasks)).toBe(true);
    });

    it('should reject request without token', async () => {
      const res = await request(app).get('/api/tasks');
      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should get a specific task', async () => {
      const res = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token1}`);

      expect(res.status).toBe(200);
      expect(res.body.id).toBe(taskId);
    });

    it('should return 404 for non-existent task', async () => {
      const res = await request(app)
        .get('/api/tasks/non-existent-id')
        .set('Authorization', `Bearer ${token1}`);

      expect(res.status).toBe(404);
    });

    it('should return 403 when accessing another user task', async () => {
      const res = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token2}`);

      expect(res.status).toBe(403);
      expect(res.body.error).toBe('Forbidden');
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update a task', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token1}`)
        .send({
          title: 'Updated Task',
          status: 'completed',
        });

      expect(res.status).toBe(200);
      expect(res.body.task.title).toBe('Updated Task');
      expect(res.body.task.status).toBe('completed');
    });

    it('should return 403 when updating another user task', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token2}`)
        .send({ title: 'Hacked' });

      expect(res.status).toBe(403);
    });

    it('should reject empty update', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token1}`)
        .send({});

      expect(res.status).toBe(400);
    });

    it('should return 404 for non-existent task', async () => {
      const res = await request(app)
        .put('/api/tasks/non-existent-id')
        .set('Authorization', `Bearer ${token1}`)
        .send({ title: 'Updated' });

      expect(res.status).toBe(404);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should soft delete a task', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token1}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe('Task deleted successfully');
    });

    it('should not return deleted task in GET', async () => {
      const res = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token1}`);

      expect(res.status).toBe(404);
    });

    it('should return 404 when deleting already deleted task', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${token1}`);

      expect(res.status).toBe(404);
    });

    it('should return 403 when deleting another user task', async () => {
      // Create task for user 1
      const createRes = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token1}`)
        .send({ title: 'Task', description: 'Desc' });

      const newTaskId = createRes.body.task.id;

      // Try to delete as user 2
      const res = await request(app)
        .delete(`/api/tasks/${newTaskId}`)
        .set('Authorization', `Bearer ${token2}`);

      expect(res.status).toBe(403);
    });
  });
});