import React from 'react';
import { Bell } from 'lucide-react';
import { useNotifications } from '@/presentation/shared/hooks/use-notifications.hook';
import { useTranslation } from 'react-i18next';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

import { NotificationBellProps } from './notification-bell.types';

export const NotificationBell: React.FC<NotificationBellProps> = ({ className }) => {
  const {
    user,
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    visibleNotifications,
    unreadCount,
    markAllAsRead,
    showAllNotifications,
    setShowAllNotifications,
  } = useNotifications();
  const { t } = useTranslation();

  if (!user) return null;

  return (
    <div className={`relative ${className}`}>
      <button 
        onClick={() => {
          setNotificationsOpen(!notificationsOpen);
          if (!notificationsOpen) markAllAsRead();
        }}
        className="relative p-2 text-gray-700 hover:text-[#FF6A00] transition-colors cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-100"
      >
        <Bell size={24} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4.5 h-4.5 bg-red-500 text-white text-[8px] font-extrabold rounded-full flex items-center justify-center border-2 border-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {notificationsOpen && (
        <div className="absolute top-full right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 z-[100] overflow-hidden font-sans">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <span className="font-extrabold text-sm text-gray-900">{t('notifications.title', { defaultValue: 'Notifications' })}</span>
            <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
              {notifications.length} {t('notifications.total', { defaultValue: 'total' })}
            </span>
          </div>

          <div className="divide-y divide-gray-100 max-h-[350px] overflow-y-auto">
            {visibleNotifications.length === 0 ? (
              <div className="p-8 text-center text-gray-400 font-semibold text-xs">
                {t('notifications.empty', { defaultValue: 'No notifications yet' })}
              </div>
            ) : (
              visibleNotifications.map((n: Order) => (
                <div key={n.id} className="p-4 hover:bg-gray-50/50 transition-colors flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-black ${
                    n.status === 'Pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' :
                    n.status === 'Shipped' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                    'bg-green-50 text-green-600 border border-green-100'
                  }`}>
                    {n.status === 'Pending' ? 'P' : n.status === 'Shipped' ? 'S' : 'D'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">
                      {user.role === 'admin' || user.role === 'sales' ? (
                        `${t('notifications.newOrder', { defaultValue: 'Order' })} #${n.id} - ${n.customer}`
                      ) : (
                        `${t('notifications.yourOrder', { defaultValue: 'Your order' })} #${n.id}`
                      )}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-1">
                      {t('notifications.status', { defaultValue: 'Status' })}: <span className="font-extrabold text-gray-700">{t(`admin.orders.status.${n.status.toLowerCase()}`, { defaultValue: n.status })}</span>
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {t('notifications.totalValue', { defaultValue: 'Total' })}: <span className="font-extrabold text-gray-950">${n.total.toFixed(2)}</span>
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {notifications.length > 10 && (
            <div className="p-2 border-t border-gray-100 text-center bg-gray-50/50">
              <button 
                onClick={() => setShowAllNotifications(!showAllNotifications)}
                className="text-xs font-black text-[#FF6A00] hover:text-[#E65F00] transition-colors py-1.5 px-4 cursor-pointer"
              >
                {showAllNotifications ? t('notifications.showLess', { defaultValue: 'Show Less' }) : t('notifications.showMore', { defaultValue: 'View More' })}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
