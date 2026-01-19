import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export const CareRequestPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle>간병 신청하기</CardTitle>
                        <p className="text-gray-600 mt-2">
                            환자 정보와 간병 기간을 입력해주세요. 담당자가 빠르게 연락드리겠습니다.
                        </p>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-500">폼 개발 예정 (Phase 2)</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
