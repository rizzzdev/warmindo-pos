import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleShiftRepository } from './drizzle-shift.repository-bJBx6sFr.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleShiftRepository(db);
const GET = async ({ url }) => {
  try {
    const withRoster = url.searchParams.get("withRoster") === "true";
    const shifts = await repo.findAllShifts();
    if (withRoster) {
      const roster = await repo.getRoster();
      return json({ shifts, roster });
    }
    return json(shifts);
  } catch (error) {
    console.error("[shifts GET]", error);
    return json({ error: "Gagal mengambil data shift" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const shift = await repo.createShift(input);
    return json(shift, { status: 201 });
  } catch (error) {
    console.error("[shifts POST]", error);
    return json({ error: "Gagal membuat shift baru" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-DvyZGPPH.js.map
