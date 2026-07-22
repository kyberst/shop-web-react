import { TFunction } from 'i18next';
import { Order } from '@/domain/entities/order.entity';
import { AuthUser } from '@/shared/types/auth.types';

export interface AdminOrdersViewProps {
  t: TFunction;
  state: {
    user: AuthUser | null;
    filteredOrders: Order[];
    totalItems: number;
    limit: number;
    currentPage: number;
    totalPages: number;
    selectedOrder: Order | null;
    isCreateModalOpen: boolean;
    isLoading: boolean;
    isReadOnly: boolean;
  };
  actions: {
    setPageSize: (val: number) => void;
    setCurrentPage: (val: number) => void;
    handleStatusChange: (id: string, status: string) => void;
    getStatusColor: (status: string) => string;
    setSelectedOrder: (order: Order | null) => void;
    setIsCreateModalOpen: (val: boolean) => void;
    onOrderCreated: () => void;
  };
}
