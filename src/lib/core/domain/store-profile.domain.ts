export interface StoreProfileEntity {
  id: string;
  name: string;
  address: string;
  phone: string;
  footerMessage: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateStoreProfileInput {
  name?: string;
  address?: string;
  phone?: string;
  footerMessage?: string;
}
