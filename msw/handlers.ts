import { http, HttpResponse } from 'msw';

export const handlers = [
  // a simple login flow that returns a fake token
  http.post('/api/login', async ({ request }) => {
    const { username } = (await request.json()) as { username: string };
    if (username === 'test') {
      return HttpResponse.json({ token: 'fake-jwt-token' }, { status: 200 });
    }
    return HttpResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }),
];
