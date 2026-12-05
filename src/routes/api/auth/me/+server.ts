import { json, type RequestHandler } from '@sveltejs/kit';

const SESSION_COOKIE = 'warmindo_session';

export const GET: RequestHandler = async ({ cookies }) => {
  const raw = cookies.get(SESSION_COOKIE);
  if (!raw) {
    return json({ user: null });
  }
  try {
    const session = JSON.parse(raw);
    return json({ user: session });
  } catch {
    cookies.delete(SESSION_COOKIE, { path: '/' });
    return json({ user: null });
  }
};
