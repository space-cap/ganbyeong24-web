# CareRequest (간병 신청)

## 📍 Firestore 경로
```
care_requests/{documentId}
```

## 📊 필드 구조

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|--------|------|------|------|------|
| `id` | string | ✅ | 문서 ID (자동 생성) | "abc123..." |
| `userId` | string | ✅ | 신청자 UID (Firebase Auth) | "bBSZfTWfWROoOnngD5DV9S2s4tK2" |
| `patientName` | string | ✅ | 환자 이름 | "김철수" |
| `guardianName` | string | ✅ | 보호자 이름 | "김영희" |
| `patientCondition` | string | ✅ | 환자 상태/병명 | "뇌졸중 회복 중" |
| `careStartDate` | string | ✅ | 간병 시작일 (YYYY-MM-DD) | "2026-01-20" |
| `careEndDate` | string | ✅ | 간병 종료일 (YYYY-MM-DD) | "2026-01-27" |
| `location` | string | ✅ | 병원 위치 | "서울대학교병원 본관 501호" |
| `patientPhoneNumber` | string \| null | ❌ | 환자 연락처 (선택) | "010-1111-2222" |
| `guardianPhoneNumber` | string | ✅ | 보호자 연락처 | "010-1234-5678" |
| `status` | string | ✅ | 신청 상태 | "pending" (기본값) |
| `createdAt` | any | ✅ | 생성 일시 (Firebase Timestamp) | Timestamp |
| `updatedAt` | string | ❌ | 수정 일시 (ISO 8601) | "2026-01-20T10:00:00.000Z" |
| `adminNotes` | string | ❌ | 관리자 메모 (선택) | "매칭 완료" |

## 💻 TypeScript 타입 정의

```typescript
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
```

## 📝 예시 데이터

```json
{
  "id": "abc123def456",
  "userId": "bBSZfTWfWROoOnngD5DV9S2s4tK2",
  "patientName": "김철수",
  "guardianName": "김영희",
  "patientCondition": "뇌졸중 회복 중",
  "careStartDate": "2026-01-20",
  "careEndDate": "2026-01-27",
  "location": "서울대학교병원 본관 501호",
  "patientPhoneNumber": "010-1111-2222",
  "guardianPhoneNumber": "010-1234-5678",
  "status": "pending",
  "createdAt": {
    "_seconds": 1737115200,
    "_nanoseconds": 0
  }
}
```

## 🔍 쿼리 예시

### TypeScript (웹)
```typescript
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';

// 특정 사용자의 신청 목록 조회
const q = query(
  collection(db, 'care_requests'),
  where('userId', '==', currentUserId),
  orderBy('createdAt', 'desc')
);

const snapshot = await getDocs(q);
const requests = snapshot.docs.map(doc => ({
  ...doc.data(),
  id: doc.id
} as CareRequest));
```

## 📌 주의사항

1. **날짜 형식**: `careStartDate`, `careEndDate`는 문자열 형식 ("YYYY-MM-DD")
2. **전화번호 형식**: "010-XXXX-XXXX" 형식으로 저장
3. **status 값**: "pending" (기본값), "consulting", "matched", "cancelled"
4. **patientPhoneNumber**: 선택 필드이므로 `null` 또는 `undefined` 가능
5. **createdAt**: Firebase Timestamp 객체로 저장됨
6. **날짜 표시**: Timestamp를 표시할 때는 `toLocaleDateString()` 사용

## 🔄 상태 관리

### status 필드 값
- `pending`: 신청 대기 중 (기본값)
- `consulting`: 상담 중 - 관리자가 검토 중
- `matched`: 매칭 완료 - 간병사 배정 완료
- `cancelled`: 취소됨

### 상태 전환 흐름
```
pending → consulting → matched
   ↓
cancelled (언제든지 가능)
```

## 🔐 보안 규칙 (Firestore Security Rules)

```javascript
match /care_requests/{requestId} {
  // 읽기: 본인 또는 관리자만
  allow read: if request.auth != null && 
                 (resource.data.userId == request.auth.uid || 
                  get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
  
  // 생성: 인증된 사용자만
  allow create: if request.auth != null && 
                   request.resource.data.userId == request.auth.uid;
  
  // 수정: 관리자만 (status, adminNotes 변경)
  allow update: if request.auth != null && 
                   get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
  
  // 삭제: 관리자만
  allow delete: if request.auth != null && 
                   get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
}
```

## 📊 통계 및 분석

### 유용한 쿼리
```typescript
// 상태별 신청 수
const pendingRequests = await getDocs(
  query(
    collection(db, 'care_requests'),
    where('status', '==', 'pending')
  )
);

// 특정 기간 신청
const recentRequests = await getDocs(
  query(
    collection(db, 'care_requests'),
    where('createdAt', '>=', startDate),
    where('createdAt', '<=', endDate),
    orderBy('createdAt', 'desc')
  )
);
```

## 🎯 향후 확장 가능 필드
- `matchedCaregiverId`: 매칭된 간병사 ID
- `estimatedCost`: 예상 비용
- `actualCost`: 실제 비용
- `rating`: 평점 (간병 완료 후)
- `review`: 리뷰 (간병 완료 후)
