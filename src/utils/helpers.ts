import { clsx, type ClassValue } from 'clsx';

/**
 * 클래스 이름을 조합하는 유틸리티 함수
 */
export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

/**
 * 전화번호 포맷팅 (010-1234-5678)
 */
export function formatPhoneNumber(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{4})(\d{4})$/);
    if (match) {
        return `${match[1]}-${match[2]}-${match[3]}`;
    }
    return phone;
}

/**
 * 날짜 포맷팅 (YYYY-MM-DD)
 */
export function formatDate(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/**
 * 금액 포맷팅 (1,000,000원)
 */
export function formatCurrency(amount: number): string {
    return `${amount.toLocaleString('ko-KR')}원`;
}
