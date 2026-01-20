import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import type { CareRequest } from '@/types/firebase';
import { getCareRequest } from '@/services/careRequest.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';

export const CareRequestSuccessPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [careRequest, setCareRequest] = useState<CareRequest | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const requestId = searchParams.get('id');

    useEffect(() => {
        const fetchRequest = async () => {
            if (!requestId) {
                navigate('/');
                return;
            }

            try {
                const data = await getCareRequest(requestId);
                if (data) {
                    setCareRequest(data);
                } else {
                    navigate('/');
                }
            } catch (error) {
                console.error('간병 신청 조회 오류:', error);
                navigate('/');
            } finally {
                setIsLoading(false);
            }
        };

        fetchRequest();
    }, [requestId, navigate]);

    if (isLoading) {
        return <Loading />;
    }

    if (!careRequest) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* 성공 메시지 */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                        <svg
                            className="w-8 h-8 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">신청이 완료되었습니다</h1>
                    <p className="mt-2 text-gray-600">
                        빠른 시일 내에 담당자가 연락드리겠습니다
                    </p>
                </div>

                {/* 신청 정보 요약 */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>신청 정보</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">환자 이름</p>
                                    <p className="font-medium text-gray-900">{careRequest.patientName}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">보호자 이름</p>
                                    <p className="font-medium text-gray-900">{careRequest.guardianName}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">환자 상태</p>
                                    <p className="font-medium text-gray-900">{careRequest.patientCondition}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">보호자 연락처</p>
                                    <p className="font-medium text-gray-900">{careRequest.guardianPhoneNumber}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">병원 위치</p>
                                <p className="font-medium text-gray-900">{careRequest.location}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">간병 시작일</p>
                                    <p className="font-medium text-gray-900">{careRequest.careStartDate}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">간병 종료일</p>
                                    <p className="font-medium text-gray-900">{careRequest.careEndDate}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* 다음 단계 안내 */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>다음 단계</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ol className="space-y-3">
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                    1
                                </span>
                                <div>
                                    <p className="font-medium text-gray-900">담당자 배정</p>
                                    <p className="text-sm text-gray-600">
                                        영업일 기준 1일 이내에 전담 상담사가 배정됩니다
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                    2
                                </span>
                                <div>
                                    <p className="font-medium text-gray-900">상담 진행</p>
                                    <p className="text-sm text-gray-600">
                                        보호자님께 연락드려 자세한 상담을 진행합니다
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                    3
                                </span>
                                <div>
                                    <p className="font-medium text-gray-900">간병사 매칭</p>
                                    <p className="text-sm text-gray-600">
                                        조건에 맞는 전문 간병사를 매칭해드립니다
                                    </p>
                                </div>
                            </li>
                        </ol>
                    </CardContent>
                </Card>

                {/* 버튼 */}
                <div className="flex justify-center gap-4">
                    <Button variant="outline" onClick={() => navigate('/')}>
                        홈으로 돌아가기
                    </Button>
                    <Button onClick={() => navigate('/care-request')}>
                        추가 신청하기
                    </Button>
                </div>
            </div>
        </div>
    );
};
