import { j as json } from './index.js-CqOAbHPq.js';

const SESSION_COOKIE = "warmindo_session";
const POST = async ({ cookies }) => {
  cookies.delete(SESSION_COOKIE, { path: "/" });
  return json({ success: true });
};

export { POST };
//# sourceMappingURL=_server.ts-DOgC5zuL.js.map
