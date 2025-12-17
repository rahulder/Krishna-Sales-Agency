import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';
import { AdminSidebar } from './shared/component/admin-sidebar/admin-sidebar';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'admin',
    component: AdminSidebar,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Admin' },
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./features/product/product-list/product-list').then((m) => m.ProductList),
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/order-list/order-list').then((m) => m.OrderList),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/customer/customer-list/customer-list').then((m) => m.CustomerList),
      },
      {
        path: 'distributors',
        loadComponent: () =>
          import('./features/distributors/distributor-list/distributor-list').then(
            (m) => m.DistributorList
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./shared/component/not-found/not-found').then((m) => m.NotFound),
  },
];
