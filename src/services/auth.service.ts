import {
    signInWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

/**
 * 이메일/비밀번호로 로그인
 */
export const signIn = async (email: string, password: string): Promise<User> => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error: any) {
        console.error('로그인 오류:', error);

        // 사용자 친화적인 에러 메시지
        if (error.code === 'auth/user-not-found') {
            throw new Error('등록되지 않은 이메일입니다.');
        } else if (error.code === 'auth/wrong-password') {
            throw new Error('비밀번호가 올바르지 않습니다.');
        } else if (error.code === 'auth/invalid-email') {
            throw new Error('올바른 이메일 형식이 아닙니다.');
        } else if (error.code === 'auth/too-many-requests') {
            throw new Error('너무 많은 로그인 시도가 있었습니다. 잠시 후 다시 시도해주세요.');
        } else {
            throw new Error('로그인 중 오류가 발생했습니다.');
        }
    }
};

/**
 * 로그아웃
 */
export const signOut = async (): Promise<void> => {
    try {
        await firebaseSignOut(auth);
    } catch (error) {
        console.error('로그아웃 오류:', error);
        throw new Error('로그아웃 중 오류가 발생했습니다.');
    }
};

/**
 * 현재 사용자 정보 가져오기
 */
export const getCurrentUser = (): User | null => {
    return auth.currentUser;
};

/**
 * 인증 상태 변경 감지
 */
export const onAuthStateChange = (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
};
