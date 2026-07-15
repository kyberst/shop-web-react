import React from 'react';
import { MainLayout } from '@/presentation/shared/templates/main.layout';
import { SidebarFilters } from './components/sidebar-filters.component';
import { MobileCategories } from './components/mobile-categories.component';
import { ProductsToolbar } from './components/products-toolbar.component';
import { ProductCard } from './components/product-card.component';
import { Carousel } from './components/carousel.component';
import { FeaturesHighlight } from './components/features-highlight.component';
import { ProductsViewProps } from './products-view.types';

export const ProductsView: React.FC<ProductsViewProps> = ({
  t,
  products,
  totalItems,
  limit,
  setPageSize,
  currentPage,
  setCurrentPage,
  totalPages,
  categories,
  category,
  setCategory,
  sortBy,
  setSortBy,
  tradeAssurance,
  setTradeAssurance,
  verifiedOnly,
  setVerifiedOnly,
  tempMin,
  setTempMin,
  tempMax,
  setTempMax,
  handleApplyPrice,
  handleClearPrice,
  handleAddToCart,
  isLoading,
  navigate,
}) => {
  const handleCta = (slideId: number) => {
    if (slideId === 3) navigate('/admin/ai-assistant');
    else if (slideId === 2) {
      setVerifiedOnly(true);
      setCategory('');
    } else {
      setTradeAssurance(true);
    }
    document.getElementById('products-view-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MainLayout>
      <Carousel onCtaClick={handleCta} />
      <FeaturesHighlight />

      <div id="products-view-container" className="flex flex-col lg:flex-row gap-6 font-sans">
        <SidebarFilters
          categories={categories} category={category} setCategory={setCategory}
          tradeAssurance={tradeAssurance} setTradeAssurance={setTradeAssurance}
          verifiedOnly={verifiedOnly} setVerifiedOnly={setVerifiedOnly}
          tempMin={tempMin} setTempMin={setTempMin} tempMax={tempMax} setTempMax={setTempMax}
          handleApplyPrice={handleApplyPrice} handleClearPrice={handleClearPrice} t={t}
        />

        <div id="products-main-content" className="flex-1">
          <MobileCategories categories={categories} category={category} setCategory={setCategory} t={t} />
          <ProductsToolbar category={category} totalItems={totalItems} sortBy={sortBy} setSortBy={setSortBy} t={t} limit={limit} setPageSize={setPageSize} />

          {isLoading && currentPage === 1 ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#FF6A00]" />
            </div>
          ) : products.length === 0 ? (
            <div id="products-empty-state" className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-xs">
              <h3 className="text-base font-extrabold text-gray-900 mb-2">{t('products.noProductsFound')}</h3>
              <p className="text-xs text-gray-400 mb-6 max-w-sm mx-auto">{t('products.tryAdjustingFilters')}</p>
              <button onClick={handleClearPrice} className="bg-[#FF6A00] hover:bg-[#E55F00] text-white px-6 py-2.5 rounded-xl text-xs font-black transition-colors uppercase tracking-wider">
                {t('products.resetPrice')}
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div id="products-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} onViewDetails={(id) => navigate(`/product/${id}`)} t={t} />
                ))}
              </div>

              {currentPage < totalPages && (
                <div className="flex justify-center pt-4">
                  <button
                    id="btn-load-more"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={isLoading}
                    className="flex items-center gap-2 px-8 py-3 bg-[#FF6A00] hover:bg-[#E55F00] text-white rounded-xl text-sm font-black transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none shadow-md shadow-[#FF6A00]/20 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{t('products.loading')}</span>
                      </>
                    ) : (
                      <span>{t('products.loadMore')}</span>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};
