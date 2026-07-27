import React from 'react';
import { RouteObject } from 'react-router-dom';
import { ProductsPage } from '@/presentation/store/pages/products/index';
import { CartPage } from '@/presentation/store/pages/cart/index';
import { CheckoutPage } from '@/presentation/billing/pages/checkout/index';
import { LoginPage } from '@/presentation/identity/pages/login/index';
import { RegisterPage } from '@/presentation/identity/pages/register/index';
import { ForgotPasswordPage } from '@/presentation/identity/pages/forgot-password/index';
import { AdminDashboardPage } from '@/presentation/admin/pages/dashboard/index';
import { AdminProductsPage } from '@/presentation/admin/pages/products/index';
import { AdminCategoriesPage } from '@/presentation/admin/pages/categories/index';
import { AdminOrdersPage } from '@/presentation/admin/pages/orders/index';
import { AdminAiAssistantPage } from '@/presentation/admin/pages/ai-assistant/index';
import { AdminUsersPage } from '@/presentation/admin/pages/users/index';
import { ProductDetailPage } from '@/presentation/store/pages/product-detail/index';
import { AboutUsPage } from '@/presentation/store/pages/about-us/index';
import { PrivacyPage } from '@/presentation/store/pages/privacy/index';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { UserRole } from '@/domain/enums/user-role.enum';

export const routes: RouteObject[] = [
  { path: '/', element: <ProductsPage /> },
  { path: '/product/:id', element: <ProductDetailPage /> },
  { path: '/about-us', element: <AboutUsPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/cart', element: <CartPage /> },
  { 
    path: '/checkout', 
    element: (
      <AuthGuard>
        <CheckoutPage />
      </AuthGuard>
    ) 
  },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { 
    path: '/admin', 
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.SALES]}>
          <AdminDashboardPage />
        </RoleGuard>
      </AuthGuard>
    ) 
  },
  { 
    path: '/admin/products', 
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.SALES]}>
          <AdminProductsPage />
        </RoleGuard>
      </AuthGuard>
    ) 
  },
  { 
    path: '/admin/categories', 
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.SALES]}>
          <AdminCategoriesPage />
        </RoleGuard>
      </AuthGuard>
    ) 
  },
  { 
    path: '/admin/orders', 
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.SALES, UserRole.USER]}>
          <AdminOrdersPage />
        </RoleGuard>
      </AuthGuard>
    ) 
  },
  { 
    path: '/admin/ai-assistant', 
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.SALES]}>
          <AdminAiAssistantPage />
        </RoleGuard>
      </AuthGuard>
    ) 
  },
  { 
    path: '/admin/users', 
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[UserRole.ADMIN]}>
          <AdminUsersPage />
        </RoleGuard>
      </AuthGuard>
    ) 
  },
  {
    path: '*',
    element: <div style={{ padding: 20 }}><h1>404 Not Found</h1><p>Path: {window.location.pathname}</p><p>Search: {window.location.search}</p></div>
  }
];
