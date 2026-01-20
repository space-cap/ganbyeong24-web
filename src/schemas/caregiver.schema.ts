import { z } from 'zod';

/**
 * 간병사 등록 폼 스키마 (안드로이드 데이터 구조)
 */
export const caregiverSchema = z.object({
    // 기본 정보
    name: z
        .string()
        .min(1, '이름을 입력해주세요')
        .max(50, '이름은 50자 이내로 입력해주세요'),

    phone: z
        .string()
        .min(1, '연락처를 입력해주세요')
        .regex(/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/, '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)'),

    // 경력 정보
    experience: z
        .number()
        .min(0, '경력은 0년 이상이어야 합니다')
        .max(50, '경력은 50년 이하여야 합니다'),

    hasCertificate: z.boolean(),

    // 근무 조건
    availableRegions: z
        .array(z.string())
        .min(1, '최소 1개 이상의 지역을 선택해주세요'),

    desiredSalary: z
        .number()
        .min(0, '희망 급여를 입력해주세요')
        .max(10000000, '희망 급여는 1,000만원 이하여야 합니다'),

    // 자기소개
    introduction: z
        .string()
        .min(10, '자기소개는 최소 10자 이상 입력해주세요')
        .max(1000, '자기소개는 1000자 이내로 입력해주세요'),
});

export type CaregiverFormData = z.infer<typeof caregiverSchema>;
