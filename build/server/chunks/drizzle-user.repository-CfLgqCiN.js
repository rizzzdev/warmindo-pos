import { and, eq, isNull, desc } from 'drizzle-orm';
import { d as db, u as users } from './postgres-client-DciuZ7dA.js';
import { uuidv7 } from 'uuidv7';

class DrizzleUserRepository {
  constructor(database = db) {
    this.database = database;
  }
  async findById(id) {
    const rows = await this.database.select().from(users).where(and(eq(users.id, id), isNull(users.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      username: row.username,
      fullName: row.fullName,
      pinHash: row.pinHash,
      role: row.role,
      currentShift: row.currentShift,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findByUsername(username) {
    const rows = await this.database.select().from(users).where(and(eq(users.username, username), isNull(users.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      username: row.username,
      fullName: row.fullName,
      pinHash: row.pinHash,
      role: row.role,
      currentShift: row.currentShift,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findAll(includeInactive = false) {
    const conditions = [isNull(users.deletedAt)];
    if (!includeInactive) {
      conditions.push(eq(users.isActive, true));
    }
    const rows = await this.database.select().from(users).where(and(...conditions)).orderBy(desc(users.createdAt));
    return rows.map((row) => ({
      id: row.id,
      username: row.username,
      fullName: row.fullName,
      pinHash: row.pinHash,
      role: row.role,
      currentShift: row.currentShift,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }
  async create(input) {
    const id = uuidv7();
    const now = /* @__PURE__ */ new Date();
    const insertedRows = await this.database.insert(users).values({
      id,
      username: input.username,
      fullName: input.fullName,
      pinHash: input.pin,
      role: input.role,
      currentShift: input.currentShift,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    }).returning();
    const row = insertedRows[0];
    if (!row) {
      throw new Error("Gagal menyimpan data user baru");
    }
    return {
      id: row.id,
      username: row.username,
      fullName: row.fullName,
      pinHash: row.pinHash,
      role: row.role,
      currentShift: row.currentShift,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async update(id, input) {
    const updateData = {
      updatedAt: /* @__PURE__ */ new Date()
    };
    if (input.fullName !== void 0) updateData.fullName = input.fullName;
    if (input.pin !== void 0) updateData.pinHash = input.pin;
    if (input.role !== void 0) updateData.role = input.role;
    if (input.currentShift !== void 0) updateData.currentShift = input.currentShift;
    if (input.isActive !== void 0) updateData.isActive = input.isActive;
    const updatedRows = await this.database.update(users).set(updateData).where(and(eq(users.id, id), isNull(users.deletedAt))).returning();
    const row = updatedRows[0];
    if (!row) return null;
    return {
      id: row.id,
      username: row.username,
      fullName: row.fullName,
      pinHash: row.pinHash,
      role: row.role,
      currentShift: row.currentShift,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async softDelete(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(users).set({ deletedAt: now, updatedAt: now }).where(and(eq(users.id, id), isNull(users.deletedAt))).returning({ id: users.id });
    return result.length > 0;
  }
}

export { DrizzleUserRepository as D };
//# sourceMappingURL=drizzle-user.repository-CfLgqCiN.js.map
