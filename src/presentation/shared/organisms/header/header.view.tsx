import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, Globe } from 'lucide-react';
import { MobileMenu } from './components/mobile-menu.component';
import { HeaderSearch } from './components/header-search.component';
import { UserMenu } from './components/user-menu.component';
import { NotificationBell } from '@/presentation/shared/components/notifications/notification-bell.component';
import { HeaderViewProps } from './header-view.types';

export const HeaderView: React.FC<HeaderViewProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  user,
  totalItems,
  t,
  language,
  toggleLanguage,
  handleLogout,
  categoryQuery,
  setSearchQuery,
  handleSearchSubmit,
  suggestions,
  showSuggestions,
  setShowSuggestions,
  isLoadingSuggestions,
  handleSuggestionClick,
}) => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-xs">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        <button 
          className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-gray-900 active:scale-95 transition-transform"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-[#FF6A00] to-[#FF9000] rounded-xl shadow-md shadow-orange-500/20 flex items-center justify-center text-white font-black text-lg leading-none transition-transform hover:scale-105">
            A
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900 hidden xs:block">AliShop</span>
        </Link>

        <HeaderSearch
          categoryQuery={categoryQuery}
          setSearchQuery={setSearchQuery}
          showSuggestions={showSuggestions}
          setShowSuggestions={setShowSuggestions}
          isLoadingSuggestions={isLoadingSuggestions}
          suggestions={suggestions}
          handleSearchSubmit={handleSearchSubmit}
          handleSuggestionClick={handleSuggestionClick}
          t={t}
        />

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button 
            onClick={toggleLanguage}
            className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#FF6A00] transition-colors p-2"
          >
            <Globe size={18} />
            <span className="uppercase">{language}</span>
          </button>

          <UserMenu user={user} handleLogout={handleLogout} t={t} />

          <NotificationBell />

          <Link to="/cart" className="relative p-2 text-gray-700 hover:text-[#FF6A00] transition-colors">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-[#FF6A00] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white transform translate-x-1 -translate-y-1">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      <MobileMenu 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
        user={user}
        t={t as any}
        language={language}
        toggleLanguage={toggleLanguage}
        logout={handleLogout}
        categoryQuery={categoryQuery}
        setSearchQuery={setSearchQuery}
        handleSearchSubmit={handleSearchSubmit}
        suggestions={suggestions}
        handleSuggestionClick={handleSuggestionClick}
        isLoadingSuggestions={isLoadingSuggestions}
      />
    </header>
  );
};
