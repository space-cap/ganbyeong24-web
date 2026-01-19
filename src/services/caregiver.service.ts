import { collection, addDoc, doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/types/firebase';
import type { Caregiver } from '@/types/firebase';
import type { CaregiverFormData } from '@/schemas/caregiver.schema';

/**
 * 간병사 등록
 */
export const createCaregiver = async (
    data: CaregiverFormData
): Promise<string> => {
    try {
        const caregiverData: Omit<Caregiver, 'id'> = {
            name: data.name,
            phone: data.phone,
            experience: data.experience,
            hasCertificate: data.hasCertificate,
            availableRegions: [data.availableRegions], // 배열로 변환
            desiredSalary: data.desiredSalary,
            introduction: data.introduction,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        const docRef = await addDoc(
            collection(db, COLLECTIONS.CAREGIVERS),
            {
                ...caregiverData,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            }
        );

        return docRef.id;
    } catch (error) {
        console.error('간병사 등록 오류:', error);
        throw new Error('간병사 등록 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
};

/**
 * 간병사 조회
 */
export const getCaregiver = async (id: string): Promise<Caregiver | null> => {
    try {
        const docRef = doc(db, COLLECTIONS.CAREGIVERS, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
            } as Caregiver;
        }

        return null;
    } catch (error) {
        console.error('간병사 조회 오류:', error);
        throw new Error('간병사 조회 중 오류가 발생했습니다.');
    }
};

/**
 * 간병사 정보 수정
 */
export const updateCaregiver = async (
    id: string,
    data: Partial<Caregiver>
): Promise<void> => {
    try {
        const docRef = doc(db, COLLECTIONS.CAREGIVERS, id);
        await updateDoc(docRef, {
            ...data,
            updatedAt: serverTimestamp(),
        });
    } catch (error) {
        console.error('간병사 정보 수정 오류:', error);
        throw new Error('간병사 정보 수정 중 오류가 발생했습니다.');
    }
};
