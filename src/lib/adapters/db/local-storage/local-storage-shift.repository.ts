import type { ShiftRepositoryPort } from '$lib/core/ports/shift-repository.port';
import type {
  MasterShiftEntity,
  WeeklyRosterEntry,
  WeeklyRosterMap,
  CreateMasterShiftInput,
  UpdateMasterShiftInput
} from '$lib/core/domain/shift.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';

const SHIFTS_KEY = 'warmindo_pos_shifts';
const ROSTER_KEY = 'warmindo_pos_roster';

const INITIAL_SHIFTS: MasterShiftEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000070',
    name: 'Shift 1 (Pagi)',
    startTime: '08:00',
    endTime: '16:00',
    totalHours: '8 Jam',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000071',
    name: 'Shift 2 (Malam)',
    startTime: '16:00',
    endTime: '24:00',
    totalHours: '8 Jam',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  }
];

const INITIAL_ROSTER: WeeklyRosterMap = {};

export class LocalStorageShiftRepository implements ShiftRepositoryPort {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private getShiftsFromStorage(): MasterShiftEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(SHIFTS_KEY);
      if (!raw) return [...INITIAL_SHIFTS];
      try {
        const parsed = JSON.parse(raw) as Array<MasterShiftEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch {
        return [...INITIAL_SHIFTS];
      }
    }
    return [...INITIAL_SHIFTS];
  }

  private saveShiftsToStorage(shifts: MasterShiftEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(SHIFTS_KEY, JSON.stringify(shifts));
    }
  }

  private getRosterFromStorage(): WeeklyRosterMap {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(ROSTER_KEY);
      if (!raw) return { ...INITIAL_ROSTER };
      try {
        return JSON.parse(raw) as WeeklyRosterMap;
      } catch {
        return { ...INITIAL_ROSTER };
      }
    }
    return { ...INITIAL_ROSTER };
  }

  private saveRosterToStorage(roster: WeeklyRosterMap): void {
    if (this.isBrowser()) {
      localStorage.setItem(ROSTER_KEY, JSON.stringify(roster));
    }
  }

  async findAllShifts(): Promise<MasterShiftEntity[]> {
    return this.getShiftsFromStorage().filter((s) => s.deletedAt === null);
  }

  async findShiftById(id: string): Promise<MasterShiftEntity | null> {
    const shift = this.getShiftsFromStorage().find((s) => s.id === id && s.deletedAt === null);
    return shift ? { ...shift } : null;
  }

  async createShift(input: CreateMasterShiftInput): Promise<MasterShiftEntity> {
    const list = this.getShiftsFromStorage();
    const now = new Date();
    const newShift: MasterShiftEntity = {
      id: generateEntityId(),
      name: input.name,
      startTime: input.startTime,
      endTime: input.endTime,
      totalHours: input.totalHours,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newShift);
    this.saveShiftsToStorage(list);
    return { ...newShift };
  }

  async updateShift(id: string, input: UpdateMasterShiftInput): Promise<MasterShiftEntity | null> {
    const list = this.getShiftsFromStorage();
    const index = list.findIndex((s) => s.id === id && s.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated: MasterShiftEntity = {
      ...existing,
      name: input.name ?? existing.name,
      startTime: input.startTime ?? existing.startTime,
      endTime: input.endTime ?? existing.endTime,
      totalHours: input.totalHours ?? existing.totalHours,
      updatedAt: new Date()
    };
    list[index] = updated;
    this.saveShiftsToStorage(list);
    return { ...updated };
  }

  async deleteShift(id: string): Promise<boolean> {
    const list = this.getShiftsFromStorage();
    const index = list.findIndex((s) => s.id === id && s.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = { ...existing, deletedAt: new Date(), updatedAt: new Date() };
    this.saveShiftsToStorage(list);
    return true;
  }

  async getRoster(): Promise<WeeklyRosterMap> {
    return this.getRosterFromStorage();
  }

  async setRosterEntry(shiftId: string, dayOfWeek: string, userIds: string[]): Promise<WeeklyRosterEntry[]> {
    const roster = this.getRosterFromStorage();
    if (!roster[shiftId]) roster[shiftId] = {};
    roster[shiftId][dayOfWeek] = userIds;
    this.saveRosterToStorage(roster);
    return userIds.map((uid) => ({
      id: generateEntityId(),
      shiftId,
      dayOfWeek,
      userId: uid,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null
    }));
  }

  async clearRosterEntry(shiftId: string, dayOfWeek: string): Promise<boolean> {
    const roster = this.getRosterFromStorage();
    if (roster[shiftId]) {
      delete roster[shiftId][dayOfWeek];
      this.saveRosterToStorage(roster);
    }
    return true;
  }
}
