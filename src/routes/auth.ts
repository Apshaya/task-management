import { Router, Request, Response } from 'express';
import { AuthService } from '../services/auth.svc';
import { validateRequest, loginSchema } from '../utils/validator';

const router = Router();

router.post('/login', (req: Request, res: Response): void => {
  try {
    const { username, password } = validateRequest<{ username: string; password: string }>(
      loginSchema,
      req.body
    );

    const token = AuthService.login(username, password);

    if (!token) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid credentials',
      });
      return;
    }

    res.json({
      message: 'Login successful',
      token,
    });
  } catch (error) {
    res.status(400).json({
      error: 'Bad request',
      message: error instanceof Error ? error.message : 'Validation failed',
    });
  }
});

const authRouter = router;
export default authRouter;