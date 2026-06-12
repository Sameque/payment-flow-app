import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import { MainLayout } from '@/app/layouts/MainLayout';

const Dashboard = lazy(() => import('@/app/pages/Dashboard'));
const Payments = lazy(() => import('@/app/pages/Payments'));
const PaymentDetails = lazy(() => import('@/app/pages/PaymentDetails'));
const Audit = lazy(() => import('@/app/pages/Audit'));
const DLQ = lazy(() => import('@/app/pages/DLQ'));
const Monitoring = lazy(() => import('@/app/pages/Monitoring'));

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'payments', element: <Payments /> },
      { path: 'payments/:id', element: <PaymentDetails /> },
      { path: 'audit', element: <Audit /> },
      { path: 'dlq', element: <DLQ /> },
      { path: 'monitoring', element: <Monitoring /> },
    ],
  },
];
