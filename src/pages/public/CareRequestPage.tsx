import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Radio } from '@/components/ui/Radio';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { careRequestSchema } from '@/schemas/careRequest.schema';
import type { CareRequestFormData } from '@/schemas/careRequest.schema';
import { createCareRequest } from '@/services/careRequest.service';
import { useToast } from '@/hooks/useToast';

export const CareRequestPage = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<CareRequestFormData>({
        resolver: zodResolver(careRequestSchema),
    });

    const patientGender = watch('patientGender');

    const onSubmit = async (data: CareRequestFormData) => {
        try {
            setIsSubmitting(true);
            const requestId = await createCareRequest(data);
            showToast('간병 신청이 완료되었습니다!', 'success');

            // 2초 후 성공 페이지로 이동
            setTimeout(() => {
                navigate(`/care-request/success?id=${requestId}`);
            }, 2000);
        } catch (error) {
            console.error('간병 신청 오류:', error);
            showToast('간병 신청 중 오류가 발생했습니다. 다시 시도해주세요.', 'error');
            setIsSubmitting(false);
        }
    };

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
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            {/* 환자 정보 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">환자 정보</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="환자 이름"
                                        placeholder="홍길동"
                                        required
                                        error={errors.patientName?.message}
                                        {...register('patientName')}
                                    />

                                    <Input
                                        label="환자 나이"
                                        type="number"
                                        placeholder="65"
                                        required
                                        error={errors.patientAge?.message}
                                        {...register('patientAge', { valueAsNumber: true })}
                                    />

                                    <Radio
                                        label="환자 성별"
                                        name="patientGender"
                                        value={patientGender}
                                        onChange={(value) => setValue('patientGender', value as 'male' | 'female')}
                                        options={[
                                            { value: 'male', label: '남성' },
                                            { value: 'female', label: '여성' },
                                        ]}
                                        required
                                        error={errors.patientGender?.message}
                                    />
                                </div>
                            </div>

                            {/* 병원 정보 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">병원 정보</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="병원 이름"
                                        placeholder="서울대학교병원"
                                        required
                                        error={errors.hospitalName?.message}
                                        {...register('hospitalName')}
                                    />

                                    <Input
                                        label="병실 정보"
                                        placeholder="301호"
                                        required
                                        error={errors.roomNumber?.message}
                                        {...register('roomNumber')}
                                    />
                                </div>
                            </div>

                            {/* 간병 기간 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">간병 기간</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="간병 시작일"
                                        type="date"
                                        required
                                        error={errors.startDate?.message}
                                        {...register('startDate')}
                                    />

                                    <Input
                                        label="간병 기간 (일)"
                                        type="number"
                                        placeholder="7"
                                        required
                                        error={errors.duration?.message}
                                        {...register('duration', { valueAsNumber: true })}
                                    />
                                </div>
                            </div>

                            {/* 보호자 정보 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">보호자 정보</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="보호자 연락처"
                                        type="tel"
                                        placeholder="010-1234-5678"
                                        required
                                        error={errors.guardianPhone?.message}
                                        helperText="담당자가 연락드릴 전화번호를 입력해주세요"
                                        {...register('guardianPhone')}
                                    />
                                </div>
                            </div>

                            {/* 특이사항 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">특이사항 (선택)</h3>
                                <Textarea
                                    label="특이사항"
                                    placeholder="환자의 특이사항이나 요청사항을 입력해주세요"
                                    rows={5}
                                    error={errors.specialNotes?.message}
                                    helperText="최대 500자까지 입력 가능합니다"
                                    {...register('specialNotes')}
                                />
                            </div>

                            {/* 제출 버튼 */}
                            <div className="flex justify-end gap-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate('/')}
                                    disabled={isSubmitting}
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
