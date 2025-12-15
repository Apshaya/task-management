import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.svc';

const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ 
        error: 'Unauthorized',
        message: 'No token provided' 
      });
      return;
    }

    const token = authHeader.substring(7);
    const user = AuthService.verifyToken(token);

    if (!user) {
      res.status(401).json({ 
        error: 'Unauthorized',
        message: 'Invalid or expired token' 
      });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ 
      error: 'Unauthorized',
      message: 'Authentication failed' 
    });
  }
};

export default authenticate;