import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { AdminProduct, Category } from '@/infrastructure/store/product.store';
import { SearchableSelect } from './searchable-select.component';
import { ImageUploader } from './image-uploader.component';
import { COUNTRIES } from '@/shared/constants/countries';

import { ProductFormModalProps } from './product-form-modal.types';

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  product,
  categories,
  onSave,
  onCancel,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(1);
  const [category, setCategory] = useState('');
  const [moq, setMoq] = useState(1);
  const [imageUrl, setImageUrl] = useState('');
  const [supplierName, setSupplierName] = useState('');
  const [supplierCountry, setSupplierCountry] = useState('CN');
  const [isTradeAssurance, setIsTradeAssurance] = useState(true);
  const [isVerified, setIsVerified] = useState(true);

  const categoryOptions = useMemo(() => {
    return categories.map((cat) => ({ id: cat.name, name: cat.name }));
  }, [categories]);

  useEffect(() => {
    if (product) {
      setName(product.name || '');
      setDescription(product.description || '');
      setPrice(product.price || 0);
      setCategory(product.category || (categories[0]?.name || ''));
      setMoq(product.moq || 1);
      setImageUrl(product.imageUrl || '');
      setSupplierName(product.supplierName || '');
      setSupplierCountry(product.supplierCountry || 'CN');
      setIsTradeAssurance(product.isTradeAssurance !== false);
      setIsVerified(product.isVerified !== false);
    } else {
      setName('');
      setDescription('');
      setPrice(10);
      setCategory(categories[0]?.name || 'Electronics');
      setMoq(10);
      setImageUrl('');
      setSupplierName('');
      setSupplierCountry('CN');
      setIsTradeAssurance(true);
      setIsVerified(true);
    }
  }, [product, categories, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      description,
      price: Number(price),
      category,
      moq: Number(moq),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&q=80&w=400',
      supplierName,
      supplierCountry,
      isTradeAssurance,
      isVerified,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCancel} className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs" />
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-white rounded-2xl shadow-xl border border-gray-100 max-w-lg w-full overflow-hidden p-6 z-10 font-sans my-8 max-h-[90vh] flex flex-col">
          <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-4">
            <h3 className="text-lg font-bold text-gray-900">{product ? t('admin.productForm.editTitle') : t('admin.productForm.addTitle')}</h3>
            <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-100 rounded-full transition-colors"><X size={18} /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-1 flex-1">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.name')}</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.category')}</label>
                <SearchableSelect value={category} options={categoryOptions} onChange={setCategory} placeholder="Select Category" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.price')}</label>
                <input type="number" required min="0.01" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.moq')}</label>
                <input type="number" required min="1" value={moq} onChange={(e) => setMoq(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium" />
              </div>
              <ImageUploader value={imageUrl} onChange={setImageUrl} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('admin.productForm.description')}</label>
              <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-[#FF6A00] focus:border-[#FF6A00] outline-hidden bg-white text-gray-900 font-medium resize-none" />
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
            <div className="flex gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 font-semibold select-none">
                <input type="checkbox" checked={isTradeAssurance} onChange={(e) => setIsTradeAssurance(e.target.checked)} className="rounded border-gray-300 text-[#FF6A00] focus:ring-[#FF6A00]" />
                {t('admin.productForm.tradeAssurance')}
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 font-semibold select-none">
                <input type="checkbox" checked={isVerified} onChange={(e) => setIsVerified(e.target.checked)} className="rounded border-gray-300 text-[#FF6A00] focus:ring-[#FF6A00]" />
                {t('admin.productForm.verifiedSupplier')}
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button type="button" onClick={onCancel} disabled={isLoading} className="px-4 py-2 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-semibold text-sm transition-colors cursor-pointer disabled:opacity-50">{t('admin.common.cancel')}</button>
              <button type="submit" disabled={isLoading} className="px-5 py-2 bg-[#FF6A00] hover:bg-[#E55F00] text-white rounded-xl font-semibold text-sm transition-colors shadow-xs cursor-pointer flex items-center gap-2 disabled:opacity-50">
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t('admin.common.saving', { defaultValue: 'Saving...' })}
                  </>
                ) : (
                  t('admin.productForm.save')
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
