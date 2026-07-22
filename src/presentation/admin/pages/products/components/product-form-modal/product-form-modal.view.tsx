import React from 'react';
import { X } from 'lucide-react';
import { SearchableSelect } from '@/presentation/admin/pages/products/components/searchable-select';
import { ImageUploader } from '@/presentation/admin/pages/products/components/image-uploader';
import { COUNTRIES } from '@/shared/constants/countries';
import { ProductFormModalProps } from './product-form-modal.types';
import { UseProductFormModalReturn } from './product-form-modal.hook';

interface ProductFormModalViewProps extends ProductFormModalProps {
  hook: UseProductFormModalReturn;
}

export const ProductFormModalView: React.FC<ProductFormModalViewProps> = ({
  isOpen,
  onCancel,
  isLoading = false,
  hook,
}) => {
  if (!isOpen) return null;

  const {
    t,
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    category,
    setCategory,
    moq,
    setMoq,
    imageUrl,
    setImageUrl,
    supplierName,
    setSupplierName,
    supplierCountry,
    setSupplierCountry,
    isTradeAssurance,
    setIsTradeAssurance,
    isVerified,
    setIsVerified,
    errors,
    categoryOptions,
    handleSubmit,
  } = hook;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-gray-900">{t('admin.products.addNew')}</h2>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-1 flex-1 p-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
              {t('admin.productForm.name')} <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-200'} rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium`} 
            />
            {errors.name && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                {t('admin.productForm.category')} <span className="text-red-500">*</span>
              </label>
              <div className={errors.category ? 'ring-1 ring-red-500 rounded-lg' : ''}>
                <SearchableSelect value={category} options={categoryOptions} onChange={setCategory} placeholder="Select Category" />
              </div>
              {errors.category && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.category}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                {t('admin.productForm.price')} <span className="text-red-500">*</span>
              </label>
              <input 
                type="number" 
                min="0.01" 
                step="0.01" 
                value={price} 
                onChange={(e) => setPrice(Number(e.target.value))} 
                className={`w-full px-3 py-2 border ${errors.price ? 'border-red-500' : 'border-gray-200'} rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium`} 
              />
              {errors.price && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.price}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.moq')}</label>
              <input type="number" min="1" value={moq} onChange={(e) => setMoq(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium" />
            </div>
            <ImageUploader value={imageUrl} onChange={setImageUrl} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
              {t('admin.productForm.description')} <span className="text-red-500">*</span>
            </label>
            <textarea 
              rows={2} 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              className={`w-full px-3 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-200'} rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium resize-none`} 
            />
            {errors.description && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.description}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.supplierName')}</label>
              <input type="text" value={supplierName} onChange={(e) => setSupplierName(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.supplierCountry')}</label>
              <SearchableSelect value={supplierCountry} options={COUNTRIES} onChange={setSupplierCountry} placeholder="Select Country" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 py-2">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" checked={isTradeAssurance} onChange={(e) => setIsTradeAssurance(e.target.checked)} className="w-5 h-5 rounded-lg border-2 border-gray-200 text-[#FF6A00] focus:ring-[#FF6A00]" />
              <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Trade Assurance</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" checked={isVerified} onChange={(e) => setIsVerified(e.target.checked)} className="w-5 h-5 rounded-lg border-2 border-gray-200 text-[#FF6A00] focus:ring-[#FF6A00]" />
              <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Verified Supplier</span>
            </label>
          </div>
          <div className="flex gap-3 pt-4 sticky bottom-0 bg-white pb-2">
            <button type="button" onClick={onCancel} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm">
              {t('common.cancel')}
            </button>
            <button type="submit" disabled={isLoading} className="flex-1 px-4 py-2.5 bg-[#FF6A00] text-white font-bold rounded-xl hover:bg-[#e65f00] disabled:opacity-50 transition-colors text-sm shadow-lg shadow-orange-200">
              {isLoading ? t('common.saving') : t('common.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
