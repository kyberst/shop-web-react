export interface UpdateRolePermissionsRequestDto {
  role: string;
  permissions: {
    menuKey: string;
    canView: boolean;
    canEdit: boolean;
    canDelete: boolean;
  }[];
}
