import { IQuery } from '@/shared/cqrs/query-bus';

export class FindAllPermissionsQuery implements IQuery {
  readonly type = 'FindAllPermissionsQuery';
}
