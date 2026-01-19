import { z } from 'zod';

/**
 * 간병사 등록 폼 스키마
 */
export const caregiverSchema = z.object({
    // 기본 정보
    name: z
        .string()
        .min(2, '이름은 최소 2자 이상이어야 합니다')
        .max(50, '이름은 최대 50자까지 입력 가능합니다'),

    phone: z
        .string()
        .min(1, '연락처를 입력해주세요')
        .regex(
            /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/,
            '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)'
        ),

    // 경력 정보
    experience: z
        .number()
        .min(0, '경력은 0년 이상이어야 합니다')
        .max(50, '경력은 최대 50년까지 입력 가능합니다'),

    hasCertificate: z.boolean(),

    // 근무 조건
    availableRegions: z
        .string()
        .min(1, '가능 지역을 입력해주세요')
        .max(200, '가능 지역은 최대 200자까지 입력 가능합니다'),

    desiredSalary: z
        .number()
        .min(0, '희망 급여는 0원 이상이어야 합니다')
        .max(10000000, '희망 급여는 최대 1,000만원까지 입력 가능합니다'),

    // 자기소개
    introduction: z
        .string()
        .min(10, '자기소개는 최소 10자 이상 작성해주세요')
        .max(1000, '자기소개는 최대 1000자까지 입력 가능합니다'),
});

/**
 * 간병사 등록 폼 타입
 */
export type CaregiverFormData = z.infer<typeof caregiverSchema>;
