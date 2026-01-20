import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Loading } from '@/components/ui/Loading';
import { getStatistics } from '@/services/admin.service';

interface Statistics {
    totalRequests: number;
    pendingRequests: number;
    consultingRequests: number;
    matchedRequests: number;
    totalCaregivers: number;
    pendingCaregivers: number;
    approvedCaregivers: number;
}

export const DashboardPage = () => {
    const [statistics, setStatistics] = useState<Statistics | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                const stats = await getStatistics();
                setStatistics(stats);
            } catch (err: any) {
                console.error('통계 조회 오류:', err);
                setError(err.message || '통계를 불러오는 중 오류가 발생했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchStatistics();
    }, []);

    if (isLoading) {
        return <Loading />;
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800">{error}</p>
                </div>
            </div>
        );
    }

    if (!statistics) {
        return null;
    }

    return (
        <div className="p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">대시보드</h1>
                <p className="text-gray-600 mt-2">간병24 관리자 대시보드에 오신 것을 환영합니다</p>
            </div>

            {/* 통계 카드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* 총 간병 신청 */}
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-gray-600">총 간병 신청</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{statistics.totalRequests}</div>
                        <p className="text-sm text-gray-600 mt-2">
                            대기: {statistics.pendingRequests}건
                        </p>
                    </CardContent>
                </Card>

                {/* 상담 중 */}
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-gray-600">상담 중</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-primary-600">{statistics.consultingRequests}</div>
                        <p className="text-sm text-gray-600 mt-2">
                            진행 중인 상담
                        </p>
                    </CardContent>
                </Card>

                {/* 매칭 완료 */}
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-gray-600">매칭 완료</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">{statistics.matchedRequests}</div>
                        <p className="text-sm text-gray-600 mt-2">
                            성공적으로 매칭됨
                        </p>
                    </CardContent>
                </Card>

                {/* 총 간병사 */}
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-gray-600">총 간병사</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-gray-900">{statistics.totalCaregivers}</div>
                        <p className="text-sm text-gray-600 mt-2">
                            승인: {statistics.approvedCaregivers}명
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* 빠른 액세스 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 간병 신청 관리 */}
                <Card variant="elevated" className="hover:shadow-xl transition-shadow">
                    <CardHeader>
                        <CardTitle>간병 신청 관리</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 mb-4">
                            간병 신청 목록을 확인하고 상태를 관리하세요
                        </p>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">대기 중</span>
                                <span className="font-semibold text-yellow-600">{statistics.pendingRequests}건</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">상담 중</span>
                                <span className="font-semibold text-primary-600">{statistics.consultingRequests}건</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">매칭 완료</span>
                                <span className="font-semibold text-green-600">{statistics.matchedRequests}건</span>
                            </div>
                        </div>
                        <Link
                            to="/admin/care-requests"
                            className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium"
                        >
                            전체 보기 →
                        </Link>
                    </CardContent>
                </Card>

                {/* 간병사 관리 */}
                <Card variant="elevated" className="hover:shadow-xl transition-shadow">
                    <CardHeader>
                        <CardTitle>간병사 관리</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 mb-4">
                            간병사 등록 목록을 확인하고 승인/거부하세요
                        </p>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">대기 중</span>
                                <span className="font-semibold text-yellow-600">{statistics.pendingCaregivers}명</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">승인됨</span>
                                <span className="font-semibold text-green-600">{statistics.approvedCaregivers}명</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">총 등록</span>
                                <span className="font-semibold text-gray-900">{statistics.totalCaregivers}명</span>
                            </div>
                        </div>
                        <Link
                            to="/admin/caregivers"
                            className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium"
                        >
                            전체 보기 →
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
