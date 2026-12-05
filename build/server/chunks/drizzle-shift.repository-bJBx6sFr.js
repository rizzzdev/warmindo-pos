import { isNull, and, eq } from 'drizzle-orm';
import { d as db, f as masterShifts, w as weeklyRoster } from './postgres-client-DciuZ7dA.js';
import { uuidv7 } from 'uuidv7';

class DrizzleShiftRepository {
  constructor(database = db) {
    this.database = database;
  }
  rowToEntity(row) {
    return {
      id: row.id,
      name: row.name,
      startTime: row.startTime,
      endTime: row.endTime,
      totalHours: row.totalHours,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findAllShifts() {
    const rows = await this.database.select().from(masterShifts).where(isNull(masterShifts.deletedAt));
    return rows.map((r) => this.rowToEntity(r));
  }
  async findShiftById(id) {
    const rows = await this.database.select().from(masterShifts).where(and(eq(masterShifts.id, id), isNull(masterShifts.deletedAt))).limit(1);
    return rows[0] ? this.rowToEntity(rows[0]) : null;
  }
  async createShift(input) {
    const now = /* @__PURE__ */ new Date();
    const inserted = await this.database.insert(masterShifts).values({
      id: uuidv7(),
      name: input.name,
      startTime: input.startTime,
      endTime: input.endTime,
      totalHours: input.totalHours,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    }).returning();
    const row = inserted[0];
    if (!row) throw new Error("Gagal membuat shift baru");
    return this.rowToEntity(row);
  }
  async updateShift(id, input) {
    const updateData = {
      updatedAt: /* @__PURE__ */ new Date()
    };
    if (input.name !== void 0) updateData.name = input.name;
    if (input.startTime !== void 0) updateData.startTime = input.startTime;
    if (input.endTime !== void 0) updateData.endTime = input.endTime;
    if (input.totalHours !== void 0) updateData.totalHours = input.totalHours;
    const updated = await this.database.update(masterShifts).set(updateData).where(and(eq(masterShifts.id, id), isNull(masterShifts.deletedAt))).returning();
    return updated[0] ? this.rowToEntity(updated[0]) : null;
  }
  async deleteShift(id) {
    await this.database.delete(weeklyRoster).where(eq(weeklyRoster.shiftId, id));
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(masterShifts).set({ deletedAt: now, updatedAt: now }).where(and(eq(masterShifts.id, id), isNull(masterShifts.deletedAt))).returning({ id: masterShifts.id });
    return result.length > 0;
  }
  async getRoster() {
    const entries = await this.database.select().from(weeklyRoster);
    const map = {};
    for (const entry of entries) {
      if (!map[entry.shiftId]) map[entry.shiftId] = {};
      if (!map[entry.shiftId][entry.dayOfWeek]) map[entry.shiftId][entry.dayOfWeek] = [];
      map[entry.shiftId][entry.dayOfWeek].push(entry.userId);
    }
    return map;
  }
  async setRosterEntry(shiftId, dayOfWeek, userIds) {
    const now = /* @__PURE__ */ new Date();
    await this.database.delete(weeklyRoster).where(and(eq(weeklyRoster.shiftId, shiftId), eq(weeklyRoster.dayOfWeek, dayOfWeek)));
    if (userIds.length === 0) return [];
    const rows = await this.database.insert(weeklyRoster).values(
      userIds.map((userId) => ({
        id: uuidv7(),
        shiftId,
        dayOfWeek,
        userId,
        createdAt: now,
        updatedAt: now
      }))
    ).returning();
    return rows.map((r) => ({
      id: r.id,
      shiftId: r.shiftId,
      dayOfWeek: r.dayOfWeek,
      userId: r.userId,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      deletedAt: null
    }));
  }
  async clearRosterEntry(shiftId, dayOfWeek) {
    const result = await this.database.delete(weeklyRoster).where(and(eq(weeklyRoster.shiftId, shiftId), eq(weeklyRoster.dayOfWeek, dayOfWeek))).returning({ id: weeklyRoster.id });
    return result.length > 0;
  }
}

export { DrizzleShiftRepository as D };
//# sourceMappingURL=drizzle-shift.repository-bJBx6sFr.js.map
