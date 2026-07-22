import React from 'react';
import { Search } from 'lucide-react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { TFunction } from 'i18next';

interface HeaderSearchProps {
  categoryQuery: string;
  setSearchQuery: (query: string) => void;
  showSuggestions: boolean;
  setShowSuggestions: (show: boolean) => void;
  isLoadingSuggestions: boolean;
  suggestions: Product[] | null;
  handleSearchSubmit: (e: React.FormEvent) => void;
  handleSuggestionClick: (id: string) => void;
  t: TFunction;
}

export const HeaderSearch: React.FC<HeaderSearchProps> = ({
  categoryQuery,
  setSearchQuery,
  showSuggestions,
  setShowSuggestions,
  isLoadingSuggestions,
  suggestions,
  handleSearchSubmit,
  handleSuggestionClick,
  t,
}) => {
  const categoryContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryContainerRef.current && !categoryContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowSuggestions]);

  return (
    <div ref={categoryContainerRef} className="hidden sm:block flex-1 max-w-md md:max-w-lg lg:max-w-2xl mx-4 sm:mx-8 relative">
      <form onSubmit={handleSearchSubmit} className="w-full relative">
        <input
          type="text"
          value={categoryQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder={t('header.categoryPlaceholder', { defaultValue: 'Search products...' })}
          className="w-full bg-[#F2F3F7] hover:bg-[#EBECF0] border-2 border-transparent focus:bg-white focus:border-[#FF6A00] rounded-full py-2.5 pl-5 pr-14 text-sm text-gray-900 focus:outline-none transition-all shadow-inner"
        />
        <button type="submit" className="absolute right-1 top-1 bottom-1 px-4.5 bg-[#FF6A00] hover:bg-[#E65F00] text-white rounded-full flex items-center justify-center active:scale-95 transition-all shadow-sm">
          <Search size={16} />
        </button>
      </form>

      {showSuggestions && categoryQuery.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden z-50">
          {isLoadingSuggestions ? (
            <div className="p-4 text-center text-sm text-gray-500 flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-[#FF6A00] border-t-transparent rounded-full animate-spin" />
              <span>{t('header.loadingSuggestions', { defaultValue: 'Loading suggestions...' })}</span>
            </div>
          ) : suggestions && suggestions.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50">
                {t('header.productsFound', { count: suggestions.length, defaultValue: `Products found (${suggestions.length})` })}
              </div>
              <ul className="divide-y divide-gray-50 max-h-[360px] overflow-y-auto">
                {suggestions.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => handleSuggestionClick(product.id)}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 transition-colors group cursor-pointer"
                    >
                      <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100 border border-gray-100 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[#FF6A00] transition-colors truncate">{product.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                          <span className="font-bold text-[#FF6A00]">${product.price.toFixed(2)}</span>
                          {product.moq && (
                            <>
                              <span className="text-gray-300">|</span>
                              <span>{t('header.moq', { count: product.moq, defaultValue: `MOQ: ${product.moq} pcs` })}</span>
                            </>
                          )}
                          {product.supplierName && (
                            <>
                              <span className="text-gray-300">|</span>
                              <span className="truncate max-w-[140px]">{product.supplierName}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-center">
                <button type="button" onClick={(e) => handleSearchSubmit(e)} className="text-xs font-bold text-[#FF6A00] hover:text-[#E65F00] transition-colors cursor-pointer">
                  {t('header.seeAllResults', { query: categoryQuery, defaultValue: `See all matching results for "${categoryQuery}"` })}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center text-sm text-gray-500 font-medium">
              {t('header.noMatchingProducts', { query: categoryQuery, defaultValue: `No products found for "${categoryQuery}"` })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
