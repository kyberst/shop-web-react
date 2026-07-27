import React from 'react';
import { TFunction } from 'i18next';
import { UseFormReturn } from 'react-hook-form';

interface ManualOrderCustomerFormProps {
  t: TFunction;
  form: UseFormReturn<any>;
}

export const ManualOrderCustomerForm: React.FC<ManualOrderCustomerFormProps> = ({
  t,
  form,
}) => {
  const { register, formState: { errors } } = form;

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
          {...register('customer')}
          type="text"
          className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all ${errors.customer ? 'border-red-500' : 'border-gray-100'}`}
          placeholder="John Doe"
        />
        {errors.customer && <p className="text-red-500 text-[10px] mt-1 font-bold">{(errors.customer.message as string)}</p>}
      </div>

      <div>
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">
          {t('admin.orders.manual.customerEmail', { defaultValue: 'Correo Electrónico' })}
        </label>
        <input
          {...register('customerEmail')}
          type="email"
          className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all ${errors.customerEmail ? 'border-red-500' : 'border-gray-100'}`}
          placeholder="john@example.com"
        />
        {errors.customerEmail && <p className="text-red-500 text-[10px] mt-1 font-bold">{(errors.customerEmail.message as string)}</p>}
      </div>

      <div>
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">
          {t('admin.orders.manual.shippingAddress', { defaultValue: 'Dirección de Envío' })}
        </label>
        <textarea
          {...register('shippingAddress')}
          rows={3}
          className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/20 focus:border-[#FF6A00] transition-all resize-none ${errors.shippingAddress ? 'border-red-500' : 'border-gray-100'}`}
          placeholder="123 Street, City, Country"
        />
        {errors.shippingAddress && <p className="text-red-500 text-[10px] mt-1 font-bold">{(errors.shippingAddress.message as string)}</p>}
      </div>
    </div>
  );
};
