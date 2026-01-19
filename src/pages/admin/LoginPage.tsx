import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export const LoginPage = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <Card variant="elevated" className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>관리자 로그인</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-500">로그인 폼 개발 예정 (Phase 3)</p>
                </CardContent>
            </Card>
        </div>
    );
};
