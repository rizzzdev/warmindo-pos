import { j as json } from './index.js-CqOAbHPq.js';

const SESSION_COOKIE = "warmindo_session";
const GET = async ({ cookies }) => {
  const raw = cookies.get(SESSION_COOKIE);
  if (!raw) {
    return json({ user: null });
  }
  try {
    const session = JSON.parse(raw);
    return json({ user: session });
  } catch {
    cookies.delete(SESSION_COOKIE, { path: "/" });
    return json({ user: null });
  }
};

export { GET };
//# sourceMappingURL=_server.ts-CX0U4mHi.js.map
