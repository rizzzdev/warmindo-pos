import type { StoreProfileEntity, UpdateStoreProfileInput } from '../domain/store-profile.domain';

export interface StoreProfileRepositoryPort {
  get(): Promise<StoreProfileEntity | null>;
  upsert(input: UpdateStoreProfileInput): Promise<StoreProfileEntity>;
}
