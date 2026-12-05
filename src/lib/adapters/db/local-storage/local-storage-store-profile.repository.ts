import type { StoreProfileRepositoryPort } from '$lib/core/ports/store-profile-repository.port';
import type { StoreProfileEntity, UpdateStoreProfileInput } from '$lib/core/domain/store-profile.domain';

const PROFILE_KEY = 'warmindo_pos_store_profile';

const DEFAULT_PROFILE: StoreProfileEntity = {
  id: 'default',
  name: 'Warmindo JOSS',
  address: 'Jl. Selera Nusantara No. 88, Kota',
  phone: '0812-3456-7890',
  footerMessage: 'Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜',
  createdAt: new Date('2025-01-01T00:00:00Z'),
  updatedAt: new Date('2025-01-01T00:00:00Z')
};

export class LocalStorageStoreProfileRepository implements StoreProfileRepositoryPort {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private getProfileFromStorage(): StoreProfileEntity | null {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw) as StoreProfileEntity & { createdAt: string; updatedAt: string };
        return {
          ...parsed,
          createdAt: new Date(parsed.createdAt),
          updatedAt: new Date(parsed.updatedAt)
        };
      } catch {
        return null;
      }
    }
    return null;
  }

  private saveProfileToStorage(profile: StoreProfileEntity): void {
    if (this.isBrowser()) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }
  }

  async get(): Promise<StoreProfileEntity | null> {
    return this.getProfileFromStorage();
  }

  async upsert(input: UpdateStoreProfileInput): Promise<StoreProfileEntity> {
    const existing = this.getProfileFromStorage() ?? DEFAULT_PROFILE;
    const now = new Date();
    const updated: StoreProfileEntity = {
      ...existing,
      name: input.name ?? existing.name,
      address: input.address ?? existing.address,
      phone: input.phone ?? existing.phone,
      footerMessage: input.footerMessage ?? existing.footerMessage,
      updatedAt: now
    };
    this.saveProfileToStorage(updated);
    return { ...updated };
  }
}
