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
import { caregiverSchema } from '@/schemas/caregiver.schema';
import type { CaregiverFormData } from '@/schemas/caregiver.schema';
import { createCaregiver } from '@/services/caregiver.service';
import { useToast } from '@/hooks/useToast';

export const CaregiverRegisterPage = () => {
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<CaregiverFormData>({
        resolver: zodResolver(caregiverSchema),
        defaultValues: {
            hasCertificate: false,
        },
    });

    const hasCertificate = watch('hasCertificate');

    const onSubmit = async (data: CaregiverFormData) => {
        try {
            setIsSubmitting(true);
            const caregiverId = await createCaregiver(data);
            showToast('간병사 등록이 완료되었습니다!', 'success');

            // 2초 후 성공 페이지로 이동
            setTimeout(() => {
                navigate(`/caregiver-register/success?id=${caregiverId}`);
            }, 2000);
        } catch (error) {
            console.error('간병사 등록 오류:', error);
            showToast('간병사 등록 중 오류가 발생했습니다. 다시 시도해주세요.', 'error');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card variant="elevated">
                    <CardHeader>
                        <CardTitle>간병사 등록하기</CardTitle>
                        <p className="text-gray-600 mt-2">
                            경력과 자격증 정보를 입력해주세요. 담당자가 검토 후 연락드리겠습니다.
                        </p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            {/* 기본 정보 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="이름"
                                        placeholder="홍길동"
                                        required
                                        error={errors.name?.message}
                                        {...register('name')}
                                    />

                                    <Input
                                        label="연락처"
                                        type="tel"
                                        placeholder="010-1234-5678"
                                        required
                                        error={errors.phone?.message}
                                        helperText="담당자가 연락드릴 전화번호를 입력해주세요"
                                        {...register('phone')}
                                    />
                                </div>
                            </div>

                            {/* 경력 정보 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">경력 정보</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="경력 (년)"
                                        type="number"
                                        placeholder="5"
                                        required
                                        error={errors.experience?.message}
                                        helperText="간병 경력을 년 단위로 입력해주세요"
                                        {...register('experience', { valueAsNumber: true })}
                                    />

                                    <Radio
                                        label="자격증 보유 여부"
                                        name="hasCertificate"
                                        value={hasCertificate ? 'true' : 'false'}
                                        onChange={(value) => setValue('hasCertificate', value === 'true')}
                                        options={[
                                            { value: 'true', label: '있음' },
                                            { value: 'false', label: '없음' },
                                        ]}
                                        required
                                        error={errors.hasCertificate?.message}
                                    />
                                </div>
                            </div>

                            {/* 근무 조건 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">근무 조건</h3>
                                <div className="space-y-4">
                                    <Input
                                        label="가능 지역"
                                        placeholder="서울 강남구, 서초구"
                                        required
                                        error={errors.availableRegions?.message}
                                        helperText="근무 가능한 지역을 입력해주세요 (쉼표로 구분)"
                                        {...register('availableRegions')}
                                    />

                                    <Input
                                        label="희망 급여 (일급)"
                                        type="number"
                                        placeholder="150000"
                                        required
                                        error={errors.desiredSalary?.message}
                                        helperText="하루 급여를 원 단위로 입력해주세요"
                                        {...register('desiredSalary', { valueAsNumber: true })}
                                    />
                                </div>
                            </div>

                            {/* 자기소개 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">자기소개</h3>
                                <Textarea
                                    label="자기소개"
                                    placeholder="간병 경력, 전문 분야, 성격 등을 자유롭게 작성해주세요"
                                    rows={8}
                                    required
                                    error={errors.introduction?.message}
                                    helperText="최소 10자 이상, 최대 1000자까지 입력 가능합니다"
                                    {...register('introduction')}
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
                                    등록하기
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
