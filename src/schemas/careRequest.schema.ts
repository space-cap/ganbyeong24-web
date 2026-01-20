import { z } from 'zod';

/**
 * 간병 신청 폼 스키마 (안드로이드 데이터 구조)
 */
export const careRequestSchema = z.object({
    // 환자 정보
    patientName: z
        .string()
        .min(1, '환자 이름을 입력해주세요')
        .max(50, '환자 이름은 50자 이내로 입력해주세요'),

    patientCondition: z
        .string()
        .min(1, '환자 상태를 입력해주세요')
        .max(200, '환자 상태는 200자 이내로 입력해주세요'),

    patientPhoneNumber: z
        .string()
        .regex(/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/, '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)')
        .optional()
        .or(z.literal('')),

    // 보호자 정보
    guardianName: z
        .string()
        .min(1, '보호자 이름을 입력해주세요')
        .max(50, '보호자 이름은 50자 이내로 입력해주세요'),

    guardianPhoneNumber: z
        .string()
        .min(1, '보호자 연락처를 입력해주세요')
        .regex(/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/, '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)'),

    // 병원 정보
    location: z
        .string()
        .min(1, '병원 위치를 입력해주세요')
        .max(200, '병원 위치는 200자 이내로 입력해주세요'),

    // 간병 기간
    careStartDate: z
        .string()
        .min(1, '간병 시작일을 선택해주세요')
        .regex(/^\d{4}-\d{2}-\d{2}$/, '올바른 날짜 형식이 아닙니다'),

    careEndDate: z
        .string()
        .min(1, '간병 종료일을 선택해주세요')
        .regex(/^\d{4}-\d{2}-\d{2}$/, '올바른 날짜 형식이 아닙니다'),
});

export type CareRequestFormData = z.infer<typeof careRequestSchema>;
