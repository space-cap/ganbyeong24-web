import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export const DashboardPage = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">대시보드</h1>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card variant="bordered">
                    <CardHeader>
                        <CardTitle>오늘 신청</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold text-primary-600">0건</p>
                    </CardContent>
                </Card>
                <Card variant="bordered">
                    <CardHeader>
                        <CardTitle>오늘 등록</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold text-primary-600">0명</p>
                    </CardContent>
                </Card>
                <Card variant="bordered">
                    <CardHeader>
                        <CardTitle>전체 누적</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold text-primary-600">0건</p>
                    </CardContent>
                </Card>
            </div>
            <Card variant="elevated">
                <CardHeader>
                    <CardTitle>최근 7일 트렌드</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-500">차트 개발 예정 (Phase 3)</p>
                </CardContent>
            </Card>
        </div>
    );
};
