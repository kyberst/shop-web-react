import { UserRepository } from '@/domain/repositories/user.repository';
import { UserEntity } from '@/domain/entities/user.entity';
import { UserMapper, ApiUserDto } from '@/infrastructure/mappers/user.mapper';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';

export class ApiUserRepository implements UserRepository {
  constructor(private httpClient: IHttpClient) {}

  async findAll(): Promise<UserEntity[]> {
    const dtos = await this.httpClient.get<ApiUserDto[]>('/api/users');
    return UserMapper.toDomainList(dtos);
  }

  async findById(userId: string): Promise<UserEntity> {
    const dto = await this.httpClient.get<ApiUserDto>(`/api/users/${userId}`);
    return UserMapper.toDomain(dto);
  }

  async updateRole(userId: string, role: string): Promise<void> {
    await this.httpClient.patch(`/api/users/${userId}/role`, { role });
  }
}

