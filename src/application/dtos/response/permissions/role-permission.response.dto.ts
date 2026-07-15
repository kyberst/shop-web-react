export interface RolePermissionResponseDto {
  id: string;
  role: string;
  menuKey: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
}
