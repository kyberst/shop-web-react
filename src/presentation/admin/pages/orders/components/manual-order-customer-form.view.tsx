import React from 'react';
import { TFunction } from 'i18next';

interface ManualOrderCustomerFormProps {
  t: TFunction;
  customer: string;
  setCustomer: (value: string) => void;
  customerEmail: string;
  setCustomerEmail: (value: string) => void;
  shippingAddress: string;
  setShippingAddress: (value: string) => void;
}

export const ManualOrderCustomerForm: React.FC<ManualOrderCustomerFormProps> = ({
  t,
  customer,
  setCustomer,
  customerEmail,
  setCustomerEmail,
  shippingAddress,
  setShippingAddress,
}) => {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-black text-gray-800 uppercase tracking-widest border-b border-gray-100 pb-2">
        {t('admin.orders.manual.customerSection', { defaultValue: 'Datos del Cliente' })}
      </h4>
      
      <div>
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">
          {t('admin.orders.manual.customerName', { defaultValue: 'Nombre Completo' })}
        </label>
        <input
          type="text"
          required
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">
          {t('admin.orders.manual.customerEmail', { defaultValue: 'Correo Electrónico' })}
        </label>
        <input
          type="email"
          required
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all"
          placeholder="john@example.com"
        />
      </div>

      <div>
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">
          {t('admin.orders.manual.shippingAddress', { defaultValue: 'Dirección de Envío' })}
        </label>
        <textarea
          required
          value={shippingAddress}
          onChange={(e) => setShippingAddress(e.target.value)}
          rows={3}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all resize-none"
          placeholder="123 Street, City, Country"
        />
      </div>
    </div>
  );
};
