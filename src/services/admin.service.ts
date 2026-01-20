import { collection, getDocs, query, where, orderBy, updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/types/firebase';
import type { CareRequest, Caregiver } from '@/types/firebase';

/**
 * 모든 간병 신청 조회
 */
export const getAllCareRequests = async (): Promise<CareRequest[]> => {
    try {
        const q = query(
            collection(db, COLLECTIONS.CARE_REQUESTS),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const careRequests: CareRequest[] = [];

        querySnapshot.forEach((doc) => {
            careRequests.push({
                id: doc.id,
                ...doc.data(),
            } as CareRequest);
        });

        return careRequests;
    } catch (error) {
        console.error('간병 신청 조회 오류:', error);
        throw new Error('간병 신청 목록을 불러오는 중 오류가 발생했습니다.');
    }
};

/**
 * 상태별 간병 신청 조회
 */
export const getCareRequestsByStatus = async (status: string): Promise<CareRequest[]> => {
    try {
        const q = query(
            collection(db, COLLECTIONS.CARE_REQUESTS),
            where('status', '==', status),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const careRequests: CareRequest[] = [];

        querySnapshot.forEach((doc) => {
            careRequests.push({
                id: doc.id,
                ...doc.data(),
            } as CareRequest);
        });

        return careRequests;
    } catch (error) {
        console.error('간병 신청 조회 오류:', error);
        throw new Error('간병 신청 목록을 불러오는 중 오류가 발생했습니다.');
    }
};

/**
 * 간병 신청 상태 변경
 */
export const updateCareRequestStatus = async (
    id: string,
    status: 'pending' | 'consulting' | 'matched' | 'cancelled'
): Promise<void> => {
    try {
        const docRef = doc(db, COLLECTIONS.CARE_REQUESTS, id);
        await updateDoc(docRef, {
            status,
            updatedAt: new Date().toISOString(),
        });
    } catch (error) {
        console.error('상태 변경 오류:', error);
        throw new Error('상태 변경 중 오류가 발생했습니다.');
    }
};

/**
 * 모든 간병사 조회
 */
export const getAllCaregivers = async (): Promise<Caregiver[]> => {
    try {
        const q = query(
            collection(db, COLLECTIONS.CAREGIVERS),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const caregivers: Caregiver[] = [];

        querySnapshot.forEach((doc) => {
            caregivers.push({
                id: doc.id,
                ...doc.data(),
            } as Caregiver);
        });

        return caregivers;
    } catch (error) {
        console.error('간병사 조회 오류:', error);
        throw new Error('간병사 목록을 불러오는 중 오류가 발생했습니다.');
    }
};

/**
 * 상태별 간병사 조회
 */
export const getCaregiversByStatus = async (status: string): Promise<Caregiver[]> => {
    try {
        const q = query(
            collection(db, COLLECTIONS.CAREGIVERS),
            where('status', '==', status),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const caregivers: Caregiver[] = [];

        querySnapshot.forEach((doc) => {
            caregivers.push({
                id: doc.id,
                ...doc.data(),
            } as Caregiver);
        });

        return caregivers;
    } catch (error) {
        console.error('간병사 조회 오류:', error);
        throw new Error('간병사 목록을 불러오는 중 오류가 발생했습니다.');
    }
};

/**
 * 간병사 상태 변경
 */
export const updateCaregiverStatus = async (
    id: string,
    status: 'pending' | 'active' | 'inactive'
): Promise<void> => {
    try {
        const docRef = doc(db, COLLECTIONS.CAREGIVERS, id);
        await updateDoc(docRef, {
            status,
            updatedAt: new Date().toISOString(),
        });
    } catch (error) {
        console.error('상태 변경 오류:', error);
        throw new Error('상태 변경 중 오류가 발생했습니다.');
    }
};

/**
 * 통계 조회
 */
export const getStatistics = async () => {
    try {
        const [allRequests, allCaregivers] = await Promise.all([
            getAllCareRequests(),
            getAllCaregivers(),
        ]);

        return {
            totalRequests: allRequests.length,
            pendingRequests: allRequests.filter((r) => r.status === 'pending').length,
            consultingRequests: allRequests.filter((r) => r.status === 'consulting').length,
            matchedRequests: allRequests.filter((r) => r.status === 'matched').length,
            totalCaregivers: allCaregivers.length,
            pendingCaregivers: allCaregivers.filter((c) => c.status === 'pending').length,
            approvedCaregivers: allCaregivers.filter((c) => c.status === 'active').length,
        };
    } catch (error) {
        console.error('통계 조회 오류:', error);
        throw new Error('통계를 불러오는 중 오류가 발생했습니다.');
    }
};
