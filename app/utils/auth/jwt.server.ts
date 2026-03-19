import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'change-this-in-production';
export interface TokenPayload {
  userId: string;
  exp?: number;
}

export function signToken(payload: TokenPayload, expiresIn = '15m') {
  return jwt.sign(payload, SECRET, { expiresIn });
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, SECRET) as TokenPayload;
}
