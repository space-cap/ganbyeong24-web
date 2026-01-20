// Firebase 데이터 모델 타입 정의

/**
 * 간병 신청 데이터 모델
 */
export interface CareRequest {
    id: string;
    userId: string;
    patientName: string;
    guardianName: string;
    patientCondition: string;
    careStartDate: string; // "YYYY-MM-DD" 형식
    careEndDate: string; // "YYYY-MM-DD" 형식
    location: string;
    patientPhoneNumber?: string | null;
    guardianPhoneNumber: string;
    status: 'pending' | 'consulting' | 'matched' | 'cancelled';
    createdAt: any; // Firebase Timestamp
    updatedAt?: string; // ISO 8601 format
    adminNotes?: string; // 관리자 메모
}

/**
 * 간병사 등록 데이터 모델
 */
export interface Caregiver {
    id: string;
    name: string;
    phone: string;
    experience: number; // 년 단위
    hasCertificate: boolean;
    availableRegions: string[];
    desiredSalary: number;
    introduction: string;
    status: 'pending' | 'active' | 'inactive';
    createdAt: string; // ISO 8601 format
    updatedAt: string; // ISO 8601 format
    adminNotes?: string; // 관리자 메모
}

/**
 * 사용자 데이터 모델 (관리자)
 */
export interface User {
    id: string;
    email: string;
    displayName: string;
    role: 'admin' | 'user';
    createdAt: string; // ISO 8601 format
    lastLoginAt: string; // ISO 8601 format
}

/**
 * Firestore 컬렉션 이름
 */
export const COLLECTIONS = {
    CARE_REQUESTS: 'care_requests',
    CAREGIVERS: 'caregivers',
    USERS: 'users',
} as const;
