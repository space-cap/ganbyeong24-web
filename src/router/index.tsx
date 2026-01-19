import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { HomePage } from '@/pages/public/HomePage';
import { CareRequestPage } from '@/pages/public/CareRequestPage';
import { CareRequestSuccessPage } from '@/pages/public/CareRequestSuccessPage';
import { CaregiverRegisterPage } from '@/pages/public/CaregiverRegisterPage';
import { CaregiverRegisterSuccessPage } from '@/pages/public/CaregiverRegisterSuccessPage';
import { LoginPage } from '@/pages/admin/LoginPage';
import { DashboardPage } from '@/pages/admin/DashboardPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <PublicLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'care-request',
                element: <CareRequestPage />,
            },
            {
                path: 'care-request/success',
                element: <CareRequestSuccessPage />,
            },
            {
                path: 'caregiver-register',
                element: <CaregiverRegisterPage />,
            },
            {
                path: 'caregiver-register/success',
                element: <CaregiverRegisterSuccessPage />,
            },
        ],
    },
    {
        path: '/admin',
        children: [
            {
                index: true,
                element: <Navigate to="/admin/dashboard" replace />,
            },
            {
                path: 'login',
                element: <LoginPage />,
            },
            {
                element: <AdminLayout />,
                children: [
                    {
                        path: 'dashboard',
                        element: <DashboardPage />,
                    },
                    {
                        path: 'care-requests',
                        element: <div>간병 신청 관리 (Phase 3)</div>,
                    },
                    {
                        path: 'caregivers',
                        element: <div>간병사 관리 (Phase 3)</div>,
                    },
                ],
            },
        ],
    },
]);
