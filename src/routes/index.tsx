import type { ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import NotFound from '@/components/share/not.found';
import ProtectedRoute from '@/components/share/protected-route.ts';
import AppLayout from '@/layouts/app.layout';
import AdminLayout from '@/layouts/admin.layout';
import ClientLayout from '@/layouts/client.layout';
import HomePage from '@/pages/home';
import ClientJobPage from '@/pages/job';
import ClientJobDetailPage from '@/pages/job/detail';
import ClientCompanyPage from '@/pages/company';
import ClientCompanyDetailPage from '@/pages/company/detail';
import DashboardPage from '@/pages/admin/dashboard';
import CompanyPage from '@/pages/admin/company';
import UserPage from '@/pages/admin/user';
import JobPage from '@/pages/admin/job';
import ResumePage from '@/pages/admin/resume';
import PermissionPage from '@/pages/admin/permission';
import RolePage from '@/pages/admin/role';
import ViewUpsertJob from '@/components/admin/job/upsert.job';
import LoginPage from '@/pages/auth/login';
import RegisterPage from '@/pages/auth/register';

const withProtection = (element: ReactNode) => <ProtectedRoute>{element}</ProtectedRoute>;

export const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <AppLayout>
                <ClientLayout />
            </AppLayout>
        ),
        errorElement: <NotFound />,
        children: [
            { index: true, element: <HomePage /> },
            { path: 'job', element: <ClientJobPage /> },
            { path: 'job/:id', element: <ClientJobDetailPage /> },
            { path: 'company', element: <ClientCompanyPage /> },
            { path: 'company/:id', element: <ClientCompanyDetailPage /> },
        ],
    },
    {
        path: '/admin',
        element: (
            <AppLayout>
                <AdminLayout />
            </AppLayout>
        ),
        errorElement: <NotFound />,
        children: [
            { index: true, element: withProtection(<DashboardPage />) },
            { path: 'company', element: withProtection(<CompanyPage />) },
            { path: 'user', element: withProtection(<UserPage />) },
            {
                path: 'job',
                children: [
                    { index: true, element: withProtection(<JobPage />) },
                    { path: 'upsert', element: withProtection(<ViewUpsertJob />) },
                ],
            },
            { path: 'resume', element: withProtection(<ResumePage />) },
            { path: 'permission', element: withProtection(<PermissionPage />) },
            { path: 'role', element: withProtection(<RolePage />) },
        ],
    },
    { path: '/login', element: <LoginPage /> },
    { path: '/register', element: <RegisterPage /> },
]);
