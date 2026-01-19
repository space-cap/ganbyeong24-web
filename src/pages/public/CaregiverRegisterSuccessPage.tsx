import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { getCaregiver } from '@/services/caregiver.service';
import type { Caregiver } from '@/types/firebase';
import { formatPhoneNumber, formatCurrency } from '@/utils/helpers';

export const CaregiverRegisterSuccessPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const caregiverId = searchParams.get('id');

    const [caregiver, setCaregiver] = useState<Caregiver | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCaregiver = async () => {
            if (!caregiverId) {
                setError('등록 정보를 찾을 수 없습니다.');
                setIsLoading(false);
                return;
            }

            try {
                const data = await getCaregiver(caregiverId);
                if (data) {
                    setCaregiver(data);
                } else {
                    setError('등록 정보를 찾을 수 없습니다.');
                }
            } catch (err) {
                console.error('등록 정보 조회 오류:', err);
                setError('등록 정보를 불러오는 중 오류가 발생했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCaregiver();
    }, [caregiverId]);

    if (isLoading) {
        return <Loading />;
    }

    if (error || !caregiver) {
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
                            <CardTitle>간병사 등록이 완료되었습니다!</CardTitle>
                            <p className="text-gray-600 mt-2">
                                담당자가 검토 후 빠른 시일 내에 연락드리겠습니다.
                            </p>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {/* 등록 정보 요약 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">등록 정보</h3>
                                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">이름</span>
                                        <span className="font-medium">{caregiver.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">연락처</span>
                                        <span className="font-medium">{formatPhoneNumber(caregiver.phone)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">경력</span>
                                        <span className="font-medium">{caregiver.experience}년</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">자격증</span>
                                        <span className="font-medium">
                                            {caregiver.hasCertificate ? '있음' : '없음'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">가능 지역</span>
                                        <span className="font-medium">{caregiver.availableRegions.join(', ')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">희망 급여</span>
                                        <span className="font-medium">{formatCurrency(caregiver.desiredSalary)}/일</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600 block mb-1">자기소개</span>
                                        <p className="text-sm bg-white p-3 rounded border border-gray-200 whitespace-pre-wrap">
                                            {caregiver.introduction}
                                        </p>
                                    </div>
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
                                            <p className="font-medium">등록 검토</p>
                                            <p className="text-sm text-gray-600">담당자가 등록 내용을 검토합니다.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                            2
                                        </span>
                                        <div>
                                            <p className="font-medium">전화 상담</p>
                                            <p className="text-sm text-gray-600">
                                                등록하신 연락처로 전화드려 자세한 상담을 진행합니다.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                            3
                                        </span>
                                        <div>
                                            <p className="font-medium">간병 매칭</p>
                                            <p className="text-sm text-gray-600">
                                                조건에 맞는 간병 요청이 있을 때 연락드립니다.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 버튼 */}
                            <div className="flex justify-center gap-4 pt-4">
                                <Button variant="outline" onClick={() => navigate('/caregiver-register')}>
                                    추가 등록하기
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
