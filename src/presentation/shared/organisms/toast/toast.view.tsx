import React from 'react';
import { CheckCircle, XCircle, Info, X, LucideIcon } from 'lucide-react';

import { ToastViewProps } from './toast-view.types';
import { ToastType } from '@/shared/types/toast/toast.interface';

interface ToastStyle {
  borderColor: string;
  Icon: LucideIcon;
  iconColor: string;
}

const TOAST_STYLES: Record<ToastType, ToastStyle> = {
  success: {
    borderColor: 'border-green-500',
    Icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  error: {
    borderColor: 'border-red-500',
    Icon: XCircle,
    iconColor: 'text-red-500',
  },
  warning: {
    borderColor: 'border-yellow-500',
    Icon: Info,
    iconColor: 'text-yellow-500',
  },
  info: {
    borderColor: 'border-blue-500',
    Icon: Info,
    iconColor: 'text-blue-500',
  },
};

const DEFAULT_STYLE: ToastStyle = {
  borderColor: 'border-blue-500',
  Icon: Info,
  iconColor: 'text-blue-500',
};

/**
 * Presentation component for Toast container
 */
export const ToastView: React.FC<ToastViewProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-4 right-4 flex flex-col gap-2 z-[9999] pointer-events-none">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type] || DEFAULT_STYLE;
        const { borderColor, Icon, iconColor } = style;

        return (
          <div 
            key={toast.id} 
            className={`flex items-center gap-3 p-4 bg-white rounded-lg shadow-md border-l-4 ${borderColor} pointer-events-auto min-w-[300px] max-w-[400px] animate-[slideIn_0.3s_ease-out]`}
          >
            <div className={`flex-shrink-0 flex items-center justify-center ${iconColor}`}>
              <Icon size={20} />
            </div>
            <p className="m-0 flex-grow text-sm text-gray-900">{toast.message}</p>
            <button 
              onClick={() => removeToast(toast.id)}
              className="flex items-center justify-center bg-transparent border-none p-1 cursor-pointer text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
