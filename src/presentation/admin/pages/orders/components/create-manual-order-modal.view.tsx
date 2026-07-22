import React from 'react';
import { TFunction } from 'i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useCreateManualOrderModal } from './create-manual-order-modal.hook';
import { ManualOrderCustomerForm } from './manual-order-customer-form.view';
import { ManualOrderItemsForm } from './manual-order-items-form.view';

interface CreateManualOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderCreated: (order: any) => void;
  t: TFunction;
}

export const CreateManualOrderModal: React.FC<CreateManualOrderModalProps> = ({
  isOpen,
  onClose,
  onOrderCreated,
  t,
}) => {
  const {
    customer, setCustomer,
    customerEmail, setCustomerEmail,
    shippingAddress, setShippingAddress,
    selectedItems,
    products,
    submitting,
    error,
    currentProductId, setCurrentProductId,
    currentQuantity, setCurrentQuantity,
    handleAddItem,
    handleRemoveItem,
    handleCreate,
    total
  } = useCreateManualOrderModal(onClose, onOrderCreated);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white rounded-3xl max-w-4xl w-full p-8 shadow-2xl relative border border-gray-100 font-sans z-10 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                  {t('admin.orders.manual.title', { defaultValue: 'Crear Orden Manual' })}
                </h3>
                <p className="text-xs text-gray-400 font-bold tracking-wider mt-1 uppercase">
                  {t('admin.orders.manual.subtitle', { defaultValue: 'Crea una orden directamente desde el panel de control' })}
                </p>
              </div>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
                <X size={22} />
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-xs font-bold">
                {error}
              </div>
            )}

            <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              <ManualOrderCustomerForm
                t={t}
                customer={customer}
                setCustomer={setCustomer}
                customerEmail={customerEmail}
                setCustomerEmail={setCustomerEmail}
                shippingAddress={shippingAddress}
                setShippingAddress={setShippingAddress}
              />

              <ManualOrderItemsForm
                t={t}
                currentProductId={currentProductId}
                setCurrentProductId={setCurrentProductId}
                currentQuantity={currentQuantity}
                setCurrentQuantity={setCurrentQuantity}
                products={products}
                selectedItems={selectedItems}
                handleAddItem={handleAddItem}
                handleRemoveItem={handleRemoveItem}
                total={total}
              />

              <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-all text-sm"
                >
                  {t('admin.orders.manual.cancel', { defaultValue: 'Cancelar' })}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white font-black rounded-xl transition-all text-sm shadow-md cursor-pointer"
                >
                  {submitting ? t('admin.orders.manual.submitting', { defaultValue: 'Creando...' }) : t('admin.orders.manual.submit', { defaultValue: 'Crear Orden' })}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
