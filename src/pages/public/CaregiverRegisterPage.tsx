import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { caregiverSchema } from '@/schemas/caregiver.schema';
import type { CaregiverFormData } from '@/schemas/caregiver.schema';
import { createCaregiver } from '@/services/caregiver.service';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Radio } from '@/components/ui/Radio';
import { Toast } from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

const REGION_OPTIONS = [
    { value: '서울', label: '서울' },
    { value: '경기', label: '경기' },
    { value: '인천', label: '인천' },
    { value: '부산', label: '부산' },
    { value: '대구', label: '대구' },
    { value: '대전', label: '대전' },
    { value: '광주', label: '광주' },
    { value: '울산', label: '울산' },
    { value: '세종', label: '세종' },
    { value: '강원', label: '강원' },
    { value: '충북', label: '충북' },
    { value: '충남', label: '충남' },
    { value: '전북', label: '전북' },
    { value: '전남', label: '전남' },
    { value: '경북', label: '경북' },
    { value: '경남', label: '경남' },
    { value: '제주', label: '제주' },
];

export const CaregiverRegisterPage = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
    const { toast, showToast, hideToast } = useToast();

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        setValue,
    } = useForm<CaregiverFormData>({
        resolver: zodResolver(caregiverSchema),
        defaultValues: {
            hasCertificate: false,
            availableRegions: [],
        },
    });

    const handleRegionToggle = (region: string) => {
        const newRegions = selectedRegions.includes(region)
            ? selectedRegions.filter((r) => r !== region)
            : [...selectedRegions, region];

        setSelectedRegions(newRegions);
        setValue('availableRegions', newRegions);
    };

    const onSubmit = async (data: CaregiverFormData) => {
        try {
            setIsSubmitting(true);

            const caregiverId = await createCaregiver(data);

            showToast('간병사 등록이 완료되었습니다', 'success');

            // 성공 페이지로 이동
            setTimeout(() => {
                navigate(`/caregiver-register/success?id=${caregiverId}`);
            }, 1000);
        } catch (error: any) {
            console.error('간병사 등록 오류:', error);
            showToast(error.message || '간병사 등록 중 오류가 발생했습니다', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">간병사 등록</h1>
                    <p className="mt-2 text-gray-600">
                        간병사로 활동하시려면 아래 정보를 입력해주세요
                    </p>
                </div>

                <Card>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* 기본 정보 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h2>
                                <div className="space-y-4">
                                    <Input
                                        label="이름"
                                        placeholder="홍길동"
                                        error={errors.name?.message}
                                        {...register('name')}
                                    />

                                    <Input
                                        label="연락처"
                                        placeholder="010-1234-5678"
                                        error={errors.phone?.message}
                                        {...register('phone')}
                                    />
                                </div>
                            </div>

                            {/* 경력 정보 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">경력 정보</h2>
                                <div className="space-y-4">
                                    <Input
                                        label="경력 (년)"
                                        type="number"
                                        placeholder="5"
                                        error={errors.experience?.message}
                                        {...register('experience', { valueAsNumber: true })}
                                    />

                                    <Controller
                                        name="hasCertificate"
                                        control={control}
                                        render={({ field }) => (
                                            <Radio
                                                name="hasCertificate"
                                                label="요양보호사 자격증 보유 여부"
                                                options={[
                                                    { value: 'true', label: '보유' },
                                                    { value: 'false', label: '미보유' },
                                                ]}
                                                value={field.value ? 'true' : 'false'}
                                                onChange={(value) => field.onChange(value === 'true')}
                                                error={errors.hasCertificate?.message}
                                            />
                                        )}
                                    />
                                </div>
                            </div>

                            {/* 근무 조건 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">근무 조건</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            가능 지역 (복수 선택 가능)
                                        </label>
                                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                            {REGION_OPTIONS.map((region) => (
                                                <button
                                                    key={region.value}
                                                    type="button"
                                                    onClick={() => handleRegionToggle(region.value)}
                                                    className={`px-3 py-2 text-sm rounded-md border transition-colors ${selectedRegions.includes(region.value)
                                                        ? 'bg-primary-600 text-white border-primary-600'
                                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    {region.label}
                                                </button>
                                            ))}
                                        </div>
                                        {errors.availableRegions && (
                                            <p className="mt-1 text-sm text-red-600">{errors.availableRegions.message}</p>
                                        )}
                                    </div>

                                    <Input
                                        label="희망 급여 (원/일)"
                                        type="number"
                                        placeholder="100000"
                                        error={errors.desiredSalary?.message}
                                        {...register('desiredSalary', { valueAsNumber: true })}
                                    />
                                </div>
                            </div>

                            {/* 자기소개 */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">자기소개</h2>
                                <div className="space-y-4">
                                    <Textarea
                                        label="자기소개"
                                        placeholder="간병 경험, 특기, 성격 등을 자유롭게 작성해주세요"
                                        rows={5}
                                        error={errors.introduction?.message}
                                        {...register('introduction')}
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
