export interface RolePermission {
  id: string;
  role: string;
  menuKey: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
}
