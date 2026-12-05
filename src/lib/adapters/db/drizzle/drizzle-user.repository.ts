import { eq, and, isNull, desc } from 'drizzle-orm';
import type { UserRepositoryPort } from '$lib/core/ports/user-repository.port';
import type { UserEntity, CreateUserInput, UpdateUserInput } from '$lib/core/domain/user.domain';
import { db, type AppDatabase } from '../postgres-client';
import { users } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleUserRepository implements UserRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async findById(id: string): Promise<UserEntity | null> {
    const rows = await this.database
      .select()
      .from(users)
      .where(and(eq(users.id, id), isNull(users.deletedAt)))
      .limit(1);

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

  async findByUsername(username: string): Promise<UserEntity | null> {
    const rows = await this.database
      .select()
      .from(users)
      .where(and(eq(users.username, username), isNull(users.deletedAt)))
      .limit(1);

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

  async findAll(includeInactive: boolean = false): Promise<UserEntity[]> {
    const conditions = [isNull(users.deletedAt)];
    if (!includeInactive) {
      conditions.push(eq(users.isActive, true));
    }

    const rows = await this.database
      .select()
      .from(users)
      .where(and(...conditions))
      .orderBy(desc(users.createdAt));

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

  async create(input: CreateUserInput): Promise<UserEntity> {
    const id = uuidv7();
    const now = new Date();

    const insertedRows = await this.database
      .insert(users)
      .values({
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
      })
      .returning();

    const row = insertedRows[0];
    if (!row) {
      throw new Error('Gagal menyimpan data user baru');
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

  async update(id: string, input: UpdateUserInput): Promise<UserEntity | null> {
    const updateData: {
      fullName?: string;
      pinHash?: string;
      role?: 'owner' | 'cashier' | 'cook';
      currentShift?: 'morning' | 'afternoon' | 'night';
      isActive?: boolean;
      updatedAt: Date;
    } = {
      updatedAt: new Date()
    };

    if (input.fullName !== undefined) updateData.fullName = input.fullName;
    if (input.pin !== undefined) updateData.pinHash = input.pin;
    if (input.role !== undefined) updateData.role = input.role;
    if (input.currentShift !== undefined) updateData.currentShift = input.currentShift;
    if (input.isActive !== undefined) updateData.isActive = input.isActive;

    const updatedRows = await this.database
      .update(users)
      .set(updateData)
      .where(and(eq(users.id, id), isNull(users.deletedAt)))
      .returning();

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

  async softDelete(id: string): Promise<boolean> {
    const now = new Date();
    const result = await this.database
      .update(users)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(users.id, id), isNull(users.deletedAt)))
      .returning({ id: users.id });

    return result.length > 0;
  }
}
