import type { UserEntity, CreateUserInput, UpdateUserInput } from '../domain/user.domain';

export interface UserRepositoryPort {
  findById(id: string): Promise<UserEntity | null>;
  findByUsername(username: string): Promise<UserEntity | null>;
  findAll(includeInactive?: boolean): Promise<UserEntity[]>;
  create(input: CreateUserInput): Promise<UserEntity>;
  update(id: string, input: UpdateUserInput): Promise<UserEntity | null>;
  softDelete(id: string): Promise<boolean>;
}
