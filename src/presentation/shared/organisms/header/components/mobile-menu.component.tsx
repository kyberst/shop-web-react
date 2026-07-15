import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, User, Globe, X, Search } from 'lucide-react';
import { AuthUser } from '@/shared/types/auth.types';

import { MobileMenuProps } from './mobile-menu.types';

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  user,
  t,
  toggleLanguage,
  logout,
  language,
  categoryQuery,
  setSearchQuery,
  handleSearchSubmit,
  suggestions,
  handleSuggestionClick,
  isLoadingSuggestions,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] lg:hidden" onClick={onClose}>
      <div className="absolute top-0 left-0 w-4/5 max-w-sm h-full bg-white shadow-xl flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <span className="font-bold text-lg text-gray-900">{t('header.menu')}</span>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-900">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 flex-1 overflow-y-auto space-y-6">
          {/* Search input in Mobile Drawer */}
          {handleSearchSubmit && setSearchQuery && (
            <div className="relative space-y-2">
              <form onSubmit={(e) => { handleSearchSubmit(e); onClose(); }} className="relative">
                <input
                  type="text"
                  value={categoryQuery || ''}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('header.categoryPlaceholder', { defaultValue: 'Search products...' })}
                  className="w-full bg-[#F2F3F7] hover:bg-[#EBECF0] border border-gray-200 focus:bg-white focus:border-[#FF6A00] rounded-xl py-2.5 pl-4 pr-12 text-sm text-gray-900 focus:outline-none transition-all shadow-inner"
                />
                <button type="submit" className="absolute right-1.5 top-1.5 bottom-1.5 px-3.5 bg-[#FF6A00] text-white rounded-lg flex items-center justify-center hover:bg-[#E65F00] transition-all active:scale-95">
                  <Search size={16} />
                </button>
              </form>

              {/* Suggestions in Mobile Menu */}
              {categoryQuery && categoryQuery.trim() && (
                <div className="bg-white rounded-xl border border-gray-100 shadow-md overflow-hidden max-h-[220px] overflow-y-auto">
                  {isLoadingSuggestions ? (
                    <div className="p-3 text-center text-xs text-gray-500 flex items-center justify-center gap-1.5">
                      <div className="w-3.5 h-3.5 border-2 border-[#FF6A00] border-t-transparent rounded-full animate-spin" />
                      <span>{t('header.loadingSuggestions', { defaultValue: 'Loading...' })}</span>
                    </div>
                  ) : suggestions && suggestions.length > 0 ? (
                    <ul className="divide-y divide-gray-50">
                      {suggestions.map((product) => (
                        <li key={product.id}>
                          <button
                            type="button"
                            onClick={() => {
                              if (handleSuggestionClick) {
                                handleSuggestionClick(product.id);
                              }
                              onClose();
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2.5 transition-colors group cursor-pointer"
                          >
                            <img 
                              src={product.imageUrl} 
                              alt={product.name}
                              className="w-8 h-8 rounded-md object-cover bg-gray-100 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-gray-900 group-hover:text-[#FF6A00] truncate">
                                {product.name}
                              </h4>
                              <p className="text-[11px] font-semibold text-[#FF6A00] mt-0.5">
                                ${product.price.toFixed(2)}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-3 text-center text-xs text-gray-500">
                      {t('header.noMatchingProducts', { query: categoryQuery, defaultValue: 'No products found' })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 text-[#FF6A00] rounded-full flex items-center justify-center font-bold">
                {user.email.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm text-gray-500">{t('header.welcomeBack')}</p>
                <p className="font-bold text-gray-900">{user.email.split('@')[0]}</p>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" onClick={onClose} className="flex-1 text-center py-2 border border-gray-300 rounded-lg text-gray-700 font-medium">{t('header.signIn')}</Link>
              <Link to="/register" onClick={onClose} className="flex-1 text-center py-2 bg-[#FF6A00] text-white rounded-lg font-medium">{t('header.joinFree')}</Link>
            </div>
          )}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            {user && (
              <Link to={user.role === 'user' ? '/admin/orders' : '/admin'} onClick={onClose} className="flex items-center gap-3 w-full p-2 text-left text-gray-700 hover:bg-gray-50 rounded-lg">
                <User size={20} className="text-gray-400" />
                <span className="font-medium">{user.role === 'user' ? t('header.myOrders', { defaultValue: 'My Orders' }) : t('header.adminPanel')}</span>
              </Link>
            )}
            <button onClick={toggleLanguage} className="flex items-center gap-3 w-full p-2 text-left text-gray-700 hover:bg-gray-50 rounded-lg">
              <Globe size={20} className="text-gray-400" />
              <span className="font-medium uppercase">{t('header.languageLabel', { lang: language })}</span>
            </button>
            {user && (
              <button onClick={() => { logout(); onClose(); }} className="flex items-center gap-3 w-full p-2 text-left text-red-600 hover:bg-red-50 rounded-lg">
                <LogOut size={20} />
                <span className="font-medium">{t('header.signOut')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
