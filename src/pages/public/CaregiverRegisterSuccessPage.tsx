import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import type { Caregiver } from '@/types/firebase';
import { getCaregiver } from '@/services/caregiver.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';

export const CaregiverRegisterSuccessPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [caregiver, setCaregiver] = useState<Caregiver | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const caregiverId = searchParams.get('id');

    useEffect(() => {
        const fetchCaregiver = async () => {
            if (!caregiverId) {
                navigate('/');
                return;
            }

            try {
                const data = await getCaregiver(caregiverId);
                if (data) {
                    setCaregiver(data);
                } else {
                    navigate('/');
                }
            } catch (error) {
                console.error('간병사 조회 오류:', error);
                navigate('/');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCaregiver();
    }, [caregiverId, navigate]);

    if (isLoading) {
        return <Loading />;
    }

    if (!caregiver) {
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
                    <h1 className="text-3xl font-bold text-gray-900">등록이 완료되었습니다</h1>
                    <p className="mt-2 text-gray-600">
                        검토 후 빠른 시일 내에 연락드리겠습니다
                    </p>
                </div>

                {/* 등록 정보 요약 */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>등록 정보</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">이름</p>
                                    <p className="font-medium text-gray-900">{caregiver.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">연락처</p>
                                    <p className="font-medium text-gray-900">{caregiver.phone}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">경력</p>
                                    <p className="font-medium text-gray-900">{caregiver.experience}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">자격증</p>
                                    <p className="font-medium text-gray-900">
                                        {caregiver.hasCertificate ? '보유' : '미보유'}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">가능 지역</p>
                                <p className="font-medium text-gray-900">
                                    {Array.isArray(caregiver.availableRegions)
                                        ? caregiver.availableRegions.join(', ')
                                        : caregiver.availableRegions}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">희망 급여</p>
                                <p className="font-medium text-gray-900">
                                    {caregiver.desiredSalary.toLocaleString()}원/일
                                </p>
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
                                    <p className="font-medium text-gray-900">서류 검토</p>
                                    <p className="text-sm text-gray-600">
                                        영업일 기준 1-2일 이내에 등록 정보를 검토합니다
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                    2
                                </span>
                                <div>
                                    <p className="font-medium text-gray-900">승인 및 연락</p>
                                    <p className="text-sm text-gray-600">
                                        검토 완료 후 등록하신 연락처로 연락드립니다
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                    3
                                </span>
                                <div>
                                    <p className="font-medium text-gray-900">활동 시작</p>
                                    <p className="text-sm text-gray-600">
                                        승인 후 간병 요청에 매칭되어 활동을 시작합니다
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
                    <Button onClick={() => navigate('/caregiver-register')}>
                        추가 등록하기
                    </Button>
                </div>
            </div>
        </div>
    );
};
