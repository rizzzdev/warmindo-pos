import type {
  MasterShiftEntity,
  WeeklyRosterEntry,
  WeeklyRosterMap,
  CreateMasterShiftInput,
  UpdateMasterShiftInput
} from '../domain/shift.domain';

export interface ShiftRepositoryPort {
  findAllShifts(): Promise<MasterShiftEntity[]>;
  findShiftById(id: string): Promise<MasterShiftEntity | null>;
  createShift(input: CreateMasterShiftInput): Promise<MasterShiftEntity>;
  updateShift(id: string, input: UpdateMasterShiftInput): Promise<MasterShiftEntity | null>;
  deleteShift(id: string): Promise<boolean>;

  getRoster(): Promise<WeeklyRosterMap>;
  setRosterEntry(shiftId: string, dayOfWeek: string, userIds: string[]): Promise<WeeklyRosterEntry[]>;
  clearRosterEntry(shiftId: string, dayOfWeek: string): Promise<boolean>;
}
