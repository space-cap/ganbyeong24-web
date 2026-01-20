import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { careRequestSchema } from '@/schemas/careRequest.schema';
import type { CareRequestFormData } from '@/schemas/careRequest.schema';
import { createCareRequest } from '@/services/careRequest.service';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

export const CareRequestPage = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast, showToast, hideToast } = useToast();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CareRequestFormData>({
        resolver: zodResolver(careRequestSchema),
    });

    const onSubmit = async (data: CareRequestFormData) => {
        try {
            setIsSubmitting(true);

            // 임시 userId (실제로는 Firebase Auth에서 가져와야 함)
            const userId = 'anonymous';

            const requestId = await createCareRequest(data, userId);

            showToast('간병 신청이 완료되었습니다', 'success');

            // 성공 페이지로 이동
            setTimeout(() => {
                navigate(`/care-request/success?id=${requestId}`);
            }, 1000);
        } catch (error: any) {
            console.error('간병 신청 오류:', error);
            showToast(error.message || '간병 신청 중 오류가 발생했습니다', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">간병 신청</h1>
                    <p className="mt-2 text-gray-600">
                        간병이 필요하신 분의 정보를 입력해주세요
                    </p>
                </div>

                <Card>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* 환자 정보 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">환자 정보</h2>
                                <div className="space-y-4">
                                    <Input
                                        label="환자 이름"
                                        placeholder="홍길동"
                                        error={errors.patientName?.message}
                                        {...register('patientName')}
                                    />

                                    <Textarea
                                        label="환자 상태"
                                        placeholder="예: 뇌졸중 회복 중, 거동 불가 등"
                                        rows={3}
                                        error={errors.patientCondition?.message}
                                        {...register('patientCondition')}
                                    />

                                    <Input
                                        label="환자 연락처 (선택사항)"
                                        placeholder="010-1234-5678"
                                        error={errors.patientPhoneNumber?.message}
                                        {...register('patientPhoneNumber')}
                                    />
                                </div>
                            </div>

                            {/* 보호자 정보 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">보호자 정보</h2>
                                <div className="space-y-4">
                                    <Input
                                        label="보호자 이름"
                                        placeholder="김철수"
                                        error={errors.guardianName?.message}
                                        {...register('guardianName')}
                                    />

                                    <Input
                                        label="보호자 연락처"
                                        placeholder="010-1234-5678"
                                        error={errors.guardianPhoneNumber?.message}
                                        {...register('guardianPhoneNumber')}
                                    />
                                </div>
                            </div>

                            {/* 병원 정보 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">병원 정보</h2>
                                <div className="space-y-4">
                                    <Input
                                        label="병원 위치"
                                        placeholder="예: 서울대학교병원 본관 501호"
                                        error={errors.location?.message}
                                        {...register('location')}
                                    />
                                </div>
                            </div>

                            {/* 간병 기간 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">간병 기간</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Input
                                        label="시작일"
                                        type="date"
                                        error={errors.careStartDate?.message}
                                        {...register('careStartDate')}
                                    />

                                    <Input
                                        label="종료일"
                                        type="date"
                                        error={errors.careEndDate?.message}
                                        {...register('careEndDate')}
                                    />
                                </div>
                            </div>

                            {/* 제출 버튼 */}
                            <div className="flex justify-end gap-4 pt-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate('/')}
                                >
                                    취소
                                </Button>
                                <Button
                                    type="submit"
                                    isLoading={isSubmitting}
                                    disabled={isSubmitting}
                                >
                                    신청하기
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>

            {/* Toast 알림 */}
            {toast.isVisible && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}
        </div>
    );
};
