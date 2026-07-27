import React from 'react';
import { TFunction } from 'i18next';
import { Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';
import { SelectedItem } from './create-manual-order-modal.hook';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

interface ManualOrderItemsFormProps {
  t: TFunction;
  currentProductId: string;
  setCurrentProductId: (value: string) => void;
  currentQuantity: number;
  setCurrentQuantity: (value: number) => void;
  products: Product[];
  selectedItems: SelectedItem[];
  handleAddItem: () => void;
  handleRemoveItem: (productId: string) => void;
  total: number;
}

export const ManualOrderItemsForm: React.FC<ManualOrderItemsFormProps> = ({
  t,
  currentProductId,
  setCurrentProductId,
  currentQuantity,
  setCurrentQuantity,
  products,
  selectedItems,
  handleAddItem,
  handleRemoveItem,
  total,
}) => {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-black text-gray-800 uppercase tracking-widest border-b border-gray-100 pb-2">
        {t('admin.orders.manual.itemsSection', { defaultValue: 'Productos e Items' })}
      </h4>

      <div className="flex gap-2">
        <div className="flex-1">
          <select
            value={currentProductId}
            onChange={(e) => setCurrentProductId(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all"
          >
            <option value="">{t('admin.orders.manual.selectProduct', { defaultValue: '-- Seleccionar Producto --' })}</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.name} - {formatCurrency(p.price)}</option>
            ))}
          </select>
        </div>
        <div className="w-20">
          <input
            type="number"
            min={1}
            value={currentQuantity}
            onChange={(e) => setCurrentQuantity(Math.max(1, Number(e.target.value)))}
            className="w-full px-3 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-center focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={handleAddItem}
          className="p-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl flex items-center justify-center transition-colors shadow-md"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="border border-gray-50 rounded-2xl overflow-hidden max-h-48 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {selectedItems.length === 0 ? (
          <p className="text-xs text-center text-gray-400 py-8 font-semibold">
            {t('admin.orders.manual.noItems', { defaultValue: 'No se han agregado productos aún.' })}
          </p>
        ) : (
          selectedItems.map((item) => (
            <div key={item.id || item.productId} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
              <div>
                <p className="text-sm font-bold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-400 font-semibold">
                  {formatCurrency(item.price)} x {item.quantity} = {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveItem(item.productId)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="flex justify-between items-center p-4 bg-[#FF6A00]/5 border border-[#FF6A00]/10 rounded-2xl">
        <span className="text-xs font-black text-[#FF6A00] uppercase tracking-wider">Total</span>
        <span className="text-xl font-black text-[#FF6A00] tracking-tight">{formatCurrency(total)}</span>
      </div>
    </div>
  );
};
