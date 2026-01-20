import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { HomePage } from '@/pages/public/HomePage';
import { CareRequestPage } from '@/pages/public/CareRequestPage';
import { CareRequestSuccessPage } from '@/pages/public/CareRequestSuccessPage';
import { CaregiverRegisterPage } from '@/pages/public/CaregiverRegisterPage';
import { CaregiverRegisterSuccessPage } from '@/pages/public/CaregiverRegisterSuccessPage';
import { LoginPage } from '@/pages/admin/LoginPage';
import { DashboardPage } from '@/pages/admin/DashboardPage';
import { CareRequestsPage } from '@/pages/admin/CareRequestsPage';
import { CaregiversPage } from '@/pages/admin/CaregiversPage';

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
                element: (
                    <ProtectedRoute>
                        <AdminLayout />
                    </ProtectedRoute>
                ),
                children: [
                    {
                        path: 'dashboard',
                        element: <DashboardPage />,
                    },
                    {
                        path: 'care-requests',
                        element: <CareRequestsPage />,
                    },
                    {
                        path: 'caregivers',
                        element: <CaregiversPage />,
                    },
                ],
            },
        ],
    },
]);
