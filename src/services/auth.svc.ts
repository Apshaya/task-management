import jwt, { SignOptions } from 'jsonwebtoken';
import { config } from '../config/env';
import { dataStore } from '../store/data';
import { UserPayload } from '../models/user';

export class AuthService {
  static login(username: string, password: string): string | null {
    const user = dataStore.findUserByUsername(username);
    
    if (!user || user.password !== password) {
      return null;
    }

    const payload: UserPayload = {
      id: user.id,
      username: user.username,
      email: user.email,
    };

    const signOptions: SignOptions = {
    expiresIn: config.jwtExpiresIn as SignOptions['expiresIn'],
    };

    const token = jwt.sign(payload, config.jwtSecret, signOptions);

    return token;
  }

  static verifyToken(token: string): UserPayload | null {
    try {
      const decoded = jwt.verify(token, config.jwtSecret) as UserPayload;
      return decoded;
    } catch (error) {
      return null;
    }
  }
}