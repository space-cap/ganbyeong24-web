import { Link, Outlet } from 'react-router-dom';

export const PublicLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="flex items-center">
                            <h1 className="text-2xl font-bold text-primary-600">간병24</h1>
                        </Link>
                        <nav className="hidden md:flex space-x-8">
                            <Link to="/care-request" className="text-gray-700 hover:text-primary-600 transition-colors">
                                간병 신청
                            </Link>
                            <Link to="/caregiver-register" className="text-gray-700 hover:text-primary-600 transition-colors">
                                간병사 등록
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-gray-50 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="text-center text-gray-600">
                        <p className="text-sm">© 2026 간병24. All rights reserved.</p>
                        <p className="text-xs mt-2">믿을 수 있는 간병 매칭 서비스</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};
