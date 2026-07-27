import { useState, useEffect, useMemo } from 'react';
import { io, Socket } from 'socket.io-client';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Hook to manage notifications logic
 */
export const useNotifications = () => {
  const { auth, sales } = useDependencies();
  const { authStore } = auth;
  const { orderStore, getOrdersUseCase } = sales;
  const user = authStore.useUser();
  const orders = orderStore.useOrders();
  const { setOrders, addOrder, updateOrder } = orderStore.useActions();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showAllNotifications, setShowAllNotifications] = useState(false);
  const [readNotifications, setReadNotifications] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('read_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Real-time notifications
  useEffect(() => {
    if (!user) return;

    const socket: Socket = io('/notifications', {
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      socket.emit('join', user.id);
    });

    const handleOrderCreated = (newOrder: Order) => {
      // Check if we should add it based on role
      const isForMe = user.role === 'admin' || user.role === 'sales' || 
                      newOrder.customerEmail === user.email || newOrder.userId === user.id;
      
      if (isForMe) {
        addOrder(newOrder);
      }
    };

    const handleOrderUpdated = (updatedOrder: Order) => {
      updateOrder(updatedOrder);
    };

    socket.on('order:created', handleOrderCreated);
    socket.on('order:updated', handleOrderUpdated);

    return () => {
      socket.off('order:created', handleOrderCreated);
      socket.off('order:updated', handleOrderUpdated);
      socket.disconnect();
    };
  }, [user, setOrders, addOrder, updateOrder]);

  // Fetch orders when user is logged in or notifications dropdown is opened
  useEffect(() => {
    if (user) {
      const fetchOrders = async () => {
        try {
          const res = await getOrdersUseCase.execute({ page: 1, limit: 50 });
          setOrders(res.items);
        } catch (err) {
          // Silent error handling
        }
      };
      fetchOrders();
    }
  }, [user, notificationsOpen, setOrders, getOrdersUseCase]);

  // Filter notifications based on role
  const notifications = useMemo(() => {
    if (!user) return [];
    if (user.role === 'admin' || user.role === 'sales') {
      return orders;
    } else {
      return orders.filter((o) => o.customerEmail === user.email || o.userId === user.id);
    }
  }, [orders, user]);

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !readNotifications.includes(n.id)).length;
  }, [notifications, readNotifications]);

  const markAllAsRead = () => {
    const ids = notifications.map((n) => n.id);
    setReadNotifications(ids);
    localStorage.setItem('read_notifications', JSON.stringify(ids));
  };

  const visibleNotifications = useMemo(() => {
    return showAllNotifications ? notifications : notifications.slice(0, 10);
  }, [notifications, showAllNotifications]);

  return {
    user,
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    visibleNotifications,
    unreadCount,
    markAllAsRead,
    showAllNotifications,
    setShowAllNotifications,
  };
};
