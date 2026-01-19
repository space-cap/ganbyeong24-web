import { z } from 'zod';

/**
 * 간병 신청 폼 스키마
 */
export const careRequestSchema = z.object({
    // 환자 정보
    patientName: z
        .string()
        .min(2, '환자 이름은 최소 2자 이상이어야 합니다')
        .max(50, '환자 이름은 최대 50자까지 입력 가능합니다'),

    patientAge: z
        .number()
        .min(1, '나이는 1세 이상이어야 합니다')
        .max(150, '올바른 나이를 입력해주세요'),

    patientGender: z.union([z.literal('male'), z.literal('female')]),

    // 병원 정보
    hospitalName: z
        .string()
        .min(2, '병원 이름은 최소 2자 이상이어야 합니다')
        .max(100, '병원 이름은 최대 100자까지 입력 가능합니다'),

    roomNumber: z
        .string()
        .min(1, '병실 정보를 입력해주세요')
        .max(50, '병실 정보는 최대 50자까지 입력 가능합니다'),

    // 간병 기간
    startDate: z
        .string()
        .min(1, '간병 시작일을 선택해주세요')
        .refine((date) => {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return selectedDate >= today;
        }, '간병 시작일은 오늘 이후여야 합니다'),

    duration: z
        .number()
        .min(1, '간병 기간은 최소 1일 이상이어야 합니다')
        .max(365, '간병 기간은 최대 365일까지 입력 가능합니다'),

    // 보호자 연락처
    guardianPhone: z
        .string()
        .min(1, '보호자 연락처를 입력해주세요')
        .regex(
            /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/,
            '올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)'
        ),

    // 특이사항 (선택)
    specialNotes: z
        .string()
        .max(500, '특이사항은 최대 500자까지 입력 가능합니다')
        .optional(),
});

/**
 * 간병 신청 폼 타입
 */
export type CareRequestFormData = z.infer<typeof careRequestSchema>;
