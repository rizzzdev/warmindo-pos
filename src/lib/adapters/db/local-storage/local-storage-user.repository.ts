import type { UserRepositoryPort } from '$lib/core/ports/user-repository.port';
import type { UserEntity, CreateUserInput, UpdateUserInput } from '$lib/core/domain/user.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';
import { simulateNetworkDelay } from '$lib/shared/utils/delay.util';

const STORAGE_KEY = 'warmindo_pos_users';

const INITIAL_USERS: UserEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000001',
    username: 'owner',
    fullName: 'Mas Agus (Owner)',
    pinHash: '123456',
    role: 'owner',
    currentShift: 'morning',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000002',
    username: 'kasir1',
    fullName: 'Budi Santoso',
    pinHash: '111111',
    role: 'cashier',
    currentShift: 'morning',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000003',
    username: 'cooker1',
    fullName: 'Kang Asep',
    pinHash: '222222',
    role: 'cook',
    currentShift: 'morning',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  }
];

export class LocalStorageUserRepository implements UserRepositoryPort {
  private memoryFallback: Map<string, UserEntity> = new Map();

  constructor() {
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
      }
    } else {
      if (this.memoryFallback.size === 0) {
        INITIAL_USERS.forEach((u) => this.memoryFallback.set(u.id, { ...u }));
      }
    }
  }

  private getAllFromStorage(): UserEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<UserEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse users from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryFallback.values());
  }

  private saveToStorage(users: UserEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } else {
      this.memoryFallback.clear();
      users.forEach((u) => this.memoryFallback.set(u.id, { ...u }));
    }
  }

  async findById(id: string): Promise<UserEntity | null> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const user = list.find((u) => u.id === id && u.deletedAt === null);
    return user ? { ...user } : null;
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const user = list.find((u) => u.username.toLowerCase() === username.toLowerCase() && u.deletedAt === null);
    return user ? { ...user } : null;
  }

  async findAll(includeInactive: boolean = false): Promise<UserEntity[]> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    return list.filter((u) => u.deletedAt === null && (includeInactive || u.isActive));
  }

  async create(input: CreateUserInput): Promise<UserEntity> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const now = new Date();
    const newUser: UserEntity = {
      id: generateEntityId(),
      username: input.username,
      fullName: input.fullName,
      pinHash: input.pin,
      role: input.role,
      currentShift: input.currentShift,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newUser);
    this.saveToStorage(list);
    return { ...newUser };
  }

  async update(id: string, input: UpdateUserInput): Promise<UserEntity | null> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((u) => u.id === id && u.deletedAt === null);
    if (index === -1) return null;

    const existing = list[index];
    if (!existing) return null;

    const updatedUser: UserEntity = {
      ...existing,
      fullName: input.fullName ?? existing.fullName,
      pinHash: input.pin ?? existing.pinHash,
      role: input.role ?? existing.role,
      currentShift: input.currentShift ?? existing.currentShift,
      isActive: input.isActive ?? existing.isActive,
      updatedAt: new Date()
    };

    list[index] = updatedUser;
    this.saveToStorage(list);
    return { ...updatedUser };
  }

  async softDelete(id: string): Promise<boolean> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((u) => u.id === id && u.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveToStorage(list);
    return true;
  }
}
