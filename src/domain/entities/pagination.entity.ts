/**
 * Standard paginated data structure for frontend
 */
export interface PaginatedData<T> {
  items: T[];
  total: number;
  page?: number;
  limit?: number;
}
