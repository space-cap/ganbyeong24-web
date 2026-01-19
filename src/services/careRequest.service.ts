import { collection, addDoc, doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/types/firebase';
import type { CareRequest } from '@/types/firebase';
import type { CareRequestFormData } from '@/schemas/careRequest.schema';

/**
 * 간병 신청 생성
 */
export const createCareRequest = async (
    data: CareRequestFormData
): Promise<string> => {
    try {
        const careRequestData: Omit<CareRequest, 'id'> = {
            patientName: data.patientName,
            patientAge: data.patientAge,
            patientGender: data.patientGender,
            hospitalName: data.hospitalName,
            roomNumber: data.roomNumber,
            startDate: data.startDate,
            duration: data.duration,
            guardianPhone: data.guardianPhone,
            specialNotes: data.specialNotes || '',
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        const docRef = await addDoc(
            collection(db, COLLECTIONS.CARE_REQUESTS),
            {
                ...careRequestData,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            }
        );

        return docRef.id;
    } catch (error) {
        console.error('간병 신청 생성 오류:', error);
        throw new Error('간병 신청 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
};

/**
 * 간병 신청 조회
 */
export const getCareRequest = async (id: string): Promise<CareRequest | null> => {
    try {
        const docRef = doc(db, COLLECTIONS.CARE_REQUESTS, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
            } as CareRequest;
        }

        return null;
    } catch (error) {
        console.error('간병 신청 조회 오류:', error);
        throw new Error('간병 신청 조회 중 오류가 발생했습니다.');
    }
};

/**
 * 간병 신청 수정
 */
export const updateCareRequest = async (
    id: string,
    data: Partial<CareRequest>
): Promise<void> => {
    try {
        const docRef = doc(db, COLLECTIONS.CARE_REQUESTS, id);
        await updateDoc(docRef, {
            ...data,
            updatedAt: serverTimestamp(),
        });
    } catch (error) {
        console.error('간병 신청 수정 오류:', error);
        throw new Error('간병 신청 수정 중 오류가 발생했습니다.');
    }
};
