import { eq, and, isNull, inArray } from 'drizzle-orm';
import type { ShiftRepositoryPort } from '$lib/core/ports/shift-repository.port';
import type {
  MasterShiftEntity,
  WeeklyRosterEntry,
  WeeklyRosterMap,
  CreateMasterShiftInput,
  UpdateMasterShiftInput
} from '$lib/core/domain/shift.domain';
import { db, type AppDatabase } from '../postgres-client';
import { masterShifts, weeklyRoster } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleShiftRepository implements ShiftRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  private rowToEntity(row: typeof masterShifts.$inferSelect): MasterShiftEntity {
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

  async findAllShifts(): Promise<MasterShiftEntity[]> {
    const rows = await this.database
      .select()
      .from(masterShifts)
      .where(isNull(masterShifts.deletedAt));
    return rows.map((r) => this.rowToEntity(r));
  }

  async findShiftById(id: string): Promise<MasterShiftEntity | null> {
    const rows = await this.database
      .select()
      .from(masterShifts)
      .where(and(eq(masterShifts.id, id), isNull(masterShifts.deletedAt)))
      .limit(1);
    return rows[0] ? this.rowToEntity(rows[0]) : null;
  }

  async createShift(input: CreateMasterShiftInput): Promise<MasterShiftEntity> {
    const now = new Date();
    const inserted = await this.database
      .insert(masterShifts)
      .values({
        id: uuidv7(),
        name: input.name,
        startTime: input.startTime,
        endTime: input.endTime,
        totalHours: input.totalHours,
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error('Gagal membuat shift baru');
    return this.rowToEntity(row);
  }

  async updateShift(id: string, input: UpdateMasterShiftInput): Promise<MasterShiftEntity | null> {
    const updateData: Partial<typeof masterShifts.$inferInsert> & { updatedAt: Date } = {
      updatedAt: new Date()
    };
    if (input.name !== undefined) updateData.name = input.name;
    if (input.startTime !== undefined) updateData.startTime = input.startTime;
    if (input.endTime !== undefined) updateData.endTime = input.endTime;
    if (input.totalHours !== undefined) updateData.totalHours = input.totalHours;

    const updated = await this.database
      .update(masterShifts)
      .set(updateData)
      .where(and(eq(masterShifts.id, id), isNull(masterShifts.deletedAt)))
      .returning();
    return updated[0] ? this.rowToEntity(updated[0]) : null;
  }

  async deleteShift(id: string): Promise<boolean> {
    // Cascade delete roster entries first, then soft-delete shift
    await this.database.delete(weeklyRoster).where(eq(weeklyRoster.shiftId, id));
    const now = new Date();
    const result = await this.database
      .update(masterShifts)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(masterShifts.id, id), isNull(masterShifts.deletedAt)))
      .returning({ id: masterShifts.id });
    return result.length > 0;
  }

  async getRoster(): Promise<WeeklyRosterMap> {
    const entries = await this.database.select().from(weeklyRoster);
    const map: WeeklyRosterMap = {};
    for (const entry of entries) {
      if (!map[entry.shiftId]) map[entry.shiftId] = {};
      if (!map[entry.shiftId][entry.dayOfWeek]) map[entry.shiftId][entry.dayOfWeek] = [];
      map[entry.shiftId][entry.dayOfWeek].push(entry.userId);
    }
    return map;
  }

  async setRosterEntry(shiftId: string, dayOfWeek: string, userIds: string[]): Promise<WeeklyRosterEntry[]> {
    const now = new Date();
    // Delete existing entries for this shift + day
    await this.database
      .delete(weeklyRoster)
      .where(and(eq(weeklyRoster.shiftId, shiftId), eq(weeklyRoster.dayOfWeek, dayOfWeek)));

    if (userIds.length === 0) return [];

    const rows = await this.database
      .insert(weeklyRoster)
      .values(
        userIds.map((userId) => ({
          id: uuidv7(),
          shiftId,
          dayOfWeek,
          userId,
          createdAt: now,
          updatedAt: now
        }))
      )
      .returning();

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

  async clearRosterEntry(shiftId: string, dayOfWeek: string): Promise<boolean> {
    const result = await this.database
      .delete(weeklyRoster)
      .where(and(eq(weeklyRoster.shiftId, shiftId), eq(weeklyRoster.dayOfWeek, dayOfWeek)))
      .returning({ id: weeklyRoster.id });
    return result.length > 0;
  }
}
