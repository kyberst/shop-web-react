import React from 'react';
import { Header } from '../organisms/header/index';
import { Footer } from '../organisms/footer/index';

import { MainLayoutProps } from './main-layout.types';

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F2F3F7] flex flex-col font-sans">
      <Header />
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-4 sm:px-6 py-6">
        {children}
      </main>
      <Footer />
    </div>
  );
};
