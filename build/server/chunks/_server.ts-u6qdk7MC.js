import { j as json } from './index.js-CqOAbHPq.js';
import { D as DrizzleUserRepository } from './drizzle-user.repository-CfLgqCiN.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import 'drizzle-orm';
import 'uuidv7';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';

const repo = new DrizzleUserRepository(db);
const GET = async () => {
  try {
    const users = await repo.findAll();
    return json(users);
  } catch (error) {
    console.error("[users GET]", error);
    return json({ error: "Gagal mengambil data pengguna" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const user = await repo.create(input);
    return json(user, { status: 201 });
  } catch (error) {
    console.error("[users POST]", error);
    return json({ error: "Gagal membuat pengguna baru" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-u6qdk7MC.js.map
