import type { BaseEntity } from './common.domain';

export type UserRole = 'owner' | 'cashier' | 'cook';

export type WorkShift = 'morning' | 'afternoon' | 'night';

export interface UserEntity extends BaseEntity {
  username: string;
  fullName: string;
  pinHash: string;
  role: UserRole;
  currentShift: WorkShift;
  isActive: boolean;
}

export interface UserSession {
  userId: string;
  username: string;
  fullName: string;
  role: UserRole;
  currentShift: WorkShift;
}

export interface CreateUserInput {
  username: string;
  fullName: string;
  pin: string;
  role: UserRole;
  currentShift: WorkShift;
}

export interface UpdateUserInput {
  fullName?: string;
  pin?: string;
  role?: UserRole;
  currentShift?: WorkShift;
  isActive?: boolean;
}
