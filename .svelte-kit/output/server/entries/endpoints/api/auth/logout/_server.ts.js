import { json } from "@sveltejs/kit";
const SESSION_COOKIE = "warmindo_session";
const POST = async ({ cookies }) => {
  cookies.delete(SESSION_COOKIE, { path: "/" });
  return json({ success: true });
};
export {
  POST
};
