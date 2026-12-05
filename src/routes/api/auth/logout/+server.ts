import { json, type RequestHandler } from '@sveltejs/kit';

const SESSION_COOKIE = 'warmindo_session';

export const POST: RequestHandler = async ({ cookies }) => {
  cookies.delete(SESSION_COOKIE, { path: '/' });
  return json({ success: true });
};
