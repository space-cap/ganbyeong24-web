import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';

export const AdminLayout = () => {
    const navigate = useNavigate();
    const { signOut } = useAuth();

    const handleLogout = async () => {
        try {
            await signOut();
            navigate('/admin/login');
        } catch (error) {
            console.error('로그아웃 오류:', error);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white">
                <div className="p-6">
                    <h1 className="text-2xl font-bold">간병24 관리자</h1>
                </div>
                <nav className="mt-6">
                    <Link
                        to="/admin/dashboard"
                        className="block px-6 py-3 hover:bg-gray-800 transition-colors"
                    >
                        📊 대시보드
                    </Link>
                    <Link
                        to="/admin/care-requests"
                        className="block px-6 py-3 hover:bg-gray-800 transition-colors"
                    >
                        📋 간병 신청 관리
                    </Link>
                    <Link
                        to="/admin/caregivers"
                        className="block px-6 py-3 hover:bg-gray-800 transition-colors"
                    >
                        👥 간병사 관리
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8">
                    <h2 className="text-xl font-semibold text-gray-800">관리자 페이지</h2>
                    <Button variant="outline" size="sm" onClick={handleLogout}>
                        로그아웃
                    </Button>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-8 bg-gray-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
