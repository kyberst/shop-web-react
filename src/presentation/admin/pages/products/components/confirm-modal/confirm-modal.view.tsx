import React from 'react';
import { ConfirmModalProps } from './confirm-modal.types';
import { Button } from '@/presentation/shared/atoms/button';

export const ConfirmModalView: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary',
  isLoading = false,
}) => {
  if (!isOpen) return null;

  const variantClasses = {
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    primary: 'bg-[#FF6A00] hover:bg-[#E65F00] text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" id="confirm-modal-overlay">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200" id="confirm-modal-container">
        <div className="p-6" id="confirm-modal-content">
          <h3 className="text-xl font-bold text-gray-900 mb-2" id="confirm-modal-title">{title}</h3>
          <div className="text-gray-600" id="confirm-modal-message">{message}</div>
        </div>
        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3" id="confirm-modal-footer">
          <Button
            className="border border-gray-300 text-gray-700 hover:bg-gray-100 bg-white shadow-sm"
            onClick={onClose}
            disabled={isLoading}
            id="confirm-modal-cancel-btn"
          >
            {cancelText}
          </Button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`px-6 py-2 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]}`}
            id="confirm-modal-confirm-btn"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing...</span>
              </div>
            ) : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
