import type { BaseEntity } from './common.domain';

export interface LoyaltyTierEntity extends BaseEntity {
  name: string;
  iconName: string;
  minVisits: number;
  discountPercentage: number;
  perkDescription: string;
  badgeColor: string;
}

export interface CustomerEntity extends BaseEntity {
  name: string;
  phoneNumber: string;
  tierId: string;
  totalVisits: number;
  totalSpent: number;
  lastVisitAt: Date | null;
}

export interface CreateCustomerInput {
  name: string;
  phoneNumber: string;
  tierId?: string;
}

export interface UpdateCustomerInput {
  name?: string;
  phoneNumber?: string;
  tierId?: string;
  totalVisits?: number;
  totalSpent?: number;
  lastVisitAt?: Date | null;
}

export interface CreateLoyaltyTierInput {
  name: string;
  iconName: string;
  minVisits: number;
  discountPercentage: number;
  perkDescription: string;
  badgeColor: string;
}

export interface UpdateLoyaltyTierInput {
  name?: string;
  iconName?: string;
  minVisits?: number;
  discountPercentage?: number;
  perkDescription?: string;
  badgeColor?: string;
}
