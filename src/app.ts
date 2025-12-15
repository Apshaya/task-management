import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import authRouter from './routes/auth';
import taskRouter from './routes/tasks';
import { errorHandler, notFoundHandler } from './middleware/error';

const app: Application = express();

// Security middleware
app.use(helmet());
app.use(cors());

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/tasks', taskRouter);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;