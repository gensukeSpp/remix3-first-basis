import type { RequestContext } from "remix/fetch-router";

import { verifyToken } from "./jwt.server";

// attach user info or handle refresh
export const authMiddleware = async (request: RequestContext) => {
  const authHeader = request.headers.get("Authorization") || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');

  if (!token) {
    return Response.json({ error: 'No token' }, { status: 401 });
  }

  try {
    const payload = verifyToken(token);
    // user info could be added to request context here
    return Response.json({ user: payload });
  } catch (err: any) {
    if (err.name === 'TokenExpiredError') {
      // in a real app we'd call a refresh endpoint and/or set a new token
      // e.g. await fetch('/api/refresh', { credentials: 'include' });
      return Response.json({ error: 'Token expired' }, { status: 401 });
    }
    return Response.json({ error: 'Invalid token' }, { status: 401 });
  }
}
