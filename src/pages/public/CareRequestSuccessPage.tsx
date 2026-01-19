import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { getCareRequest } from '@/services/careRequest.service';
import type { CareRequest } from '@/types/firebase';
import { formatDate, formatPhoneNumber } from '@/utils/helpers';

export const CareRequestSuccessPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const requestId = searchParams.get('id');

    const [careRequest, setCareRequest] = useState<CareRequest | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCareRequest = async () => {
            if (!requestId) {
                setError('신청 정보를 찾을 수 없습니다.');
                setIsLoading(false);
                return;
            }

            try {
                const data = await getCareRequest(requestId);
                if (data) {
                    setCareRequest(data);
                } else {
                    setError('신청 정보를 찾을 수 없습니다.');
                }
            } catch (err) {
                console.error('신청 정보 조회 오류:', err);
                setError('신청 정보를 불러오는 중 오류가 발생했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCareRequest();
    }, [requestId]);

    if (isLoading) {
        return <Loading />;
    }

    if (error || !careRequest) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Card variant="elevated">
                        <CardContent className="text-center py-12">
                            <div className="text-6xl mb-4">⚠️</div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">오류가 발생했습니다</h2>
                            <p className="text-gray-600 mb-6">{error}</p>
                            <Button onClick={() => navigate('/')}>홈으로 돌아가기</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card variant="elevated">
                    <CardHeader>
                        <div className="text-center">
                            <div className="text-6xl mb-4">✓</div>
                            <CardTitle>간병 신청이 완료되었습니다!</CardTitle>
                            <p className="text-gray-600 mt-2">
                                담당자가 확인 후 빠른 시일 내에 연락드리겠습니다.
                            </p>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {/* 신청 정보 요약 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">신청 정보</h3>
                                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">환자 이름</span>
                                        <span className="font-medium">{careRequest.patientName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">환자 나이</span>
                                        <span className="font-medium">{careRequest.patientAge}세</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">환자 성별</span>
                                        <span className="font-medium">
                                            {careRequest.patientGender === 'male' ? '남성' : '여성'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">병원</span>
                                        <span className="font-medium">{careRequest.hospitalName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">병실</span>
                                        <span className="font-medium">{careRequest.roomNumber}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">간병 시작일</span>
                                        <span className="font-medium">{formatDate(careRequest.startDate)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">간병 기간</span>
                                        <span className="font-medium">{careRequest.duration}일</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">보호자 연락처</span>
                                        <span className="font-medium">{formatPhoneNumber(careRequest.guardianPhone)}</span>
                                    </div>
                                    {careRequest.specialNotes && (
                                        <div>
                                            <span className="text-gray-600 block mb-1">특이사항</span>
                                            <p className="text-sm bg-white p-3 rounded border border-gray-200">
                                                {careRequest.specialNotes}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* 다음 단계 안내 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">다음 단계</h3>
                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                            1
                                        </span>
                                        <div>
                                            <p className="font-medium">신청 확인</p>
                                            <p className="text-sm text-gray-600">담당자가 신청 내용을 확인합니다.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                            2
                                        </span>
                                        <div>
                                            <p className="font-medium">전화 상담</p>
                                            <p className="text-sm text-gray-600">
                                                보호자님께 전화드려 자세한 상담을 진행합니다.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                            3
                                        </span>
                                        <div>
                                            <p className="font-medium">간병사 매칭</p>
                                            <p className="text-sm text-gray-600">
                                                조건에 맞는 전문 간병사를 매칭해드립니다.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 버튼 */}
                            <div className="flex justify-center gap-4 pt-4">
                                <Button variant="outline" onClick={() => navigate('/care-request')}>
                                    추가 신청하기
                                </Button>
                                <Button onClick={() => navigate('/')}>
                                    홈으로 돌아가기
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
