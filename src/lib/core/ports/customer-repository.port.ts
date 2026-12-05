import type {
  CustomerEntity,
  CreateCustomerInput,
  UpdateCustomerInput,
  LoyaltyTierEntity,
  CreateLoyaltyTierInput,
  UpdateLoyaltyTierInput
} from '../domain/customer.domain';

export interface CustomerRepositoryPort {
  findCustomerById(id: string): Promise<CustomerEntity | null>;
  findCustomerByPhone(phoneNumber: string): Promise<CustomerEntity | null>;
  findAllCustomers(searchQuery?: string): Promise<CustomerEntity[]>;
  createCustomer(input: CreateCustomerInput): Promise<CustomerEntity>;
  updateCustomer(id: string, input: UpdateCustomerInput): Promise<CustomerEntity | null>;
  recordCustomerVisit(id: string, spentAmount: number): Promise<CustomerEntity | null>;
  softDeleteCustomer(id: string): Promise<boolean>;

  findAllTiers(): Promise<LoyaltyTierEntity[]>;
  findTierById(id: string): Promise<LoyaltyTierEntity | null>;
  createTier(input: CreateLoyaltyTierInput): Promise<LoyaltyTierEntity>;
  updateTier(id: string, input: UpdateLoyaltyTierInput): Promise<LoyaltyTierEntity | null>;
  deleteTier(id: string): Promise<boolean>;
}
