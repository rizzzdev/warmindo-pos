import type { BaseEntity } from './common.domain';

export interface MasterShiftEntity extends BaseEntity {
  name: string;
  startTime: string; // e.g. '08:00'
  endTime: string;   // e.g. '16:00'
  totalHours: string; // e.g. '8 Jam'
}

export interface WeeklyRosterEntry extends BaseEntity {
  shiftId: string;
  dayOfWeek: string; // 'Senin' | 'Selasa' | ... | 'Minggu'
  userId: string;
}

export type WeeklyRosterMap = Record<string, Record<string, string[]>>;

export interface CreateMasterShiftInput {
  name: string;
  startTime: string;
  endTime: string;
  totalHours: string;
}

export interface UpdateMasterShiftInput {
  name?: string;
  startTime?: string;
  endTime?: string;
  totalHours?: string;
}
