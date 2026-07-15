import { IQuery } from '@/shared/cqrs/query-bus';

export class FindAllUsersQuery implements IQuery {
  readonly type = 'FindAllUsersQuery';
}
