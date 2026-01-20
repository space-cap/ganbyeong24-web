# Caregiver (간병사 등록)

## 📍 Firestore 경로
```
caregivers/{documentId}
```

## 📊 필드 구조

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|--------|------|------|------|------|
| `id` | string | ✅ | 문서 ID (자동 생성) | "xyz789..." |
| `name` | string | ✅ | 간병사 이름 | "이영희" |
| `phone` | string | ✅ | 연락처 | "010-9876-5432" |
| `experience` | number | ✅ | 경력 (년 단위) | 5 |
| `hasCertificate` | boolean | ✅ | 자격증 보유 여부 | true |
| `availableRegions` | string[] | ✅ | 가능 지역 (배열) | ["서울", "경기"] |
| `desiredSalary` | number | ✅ | 희망 급여 (원/일) | 120000 |
| `introduction` | string | ✅ | 자기소개 | "5년 경력의 간병사입니다..." |
| `status` | string | ✅ | 등록 상태 | "pending" (기본값) |
| `createdAt` | string | ✅ | 생성 일시 (ISO 8601) | "2026-01-20T10:00:00.000Z" |
| `updatedAt` | string | ✅ | 수정 일시 (ISO 8601) | "2026-01-20T10:00:00.000Z" |
| `adminNotes` | string | ❌ | 관리자 메모 (선택) | "승인 완료" |

## 💻 TypeScript 타입 정의

```typescript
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
```

## 📝 예시 데이터

```json
{
  "id": "xyz789abc123",
  "name": "이영희",
  "phone": "010-9876-5432",
  "experience": 5,
  "hasCertificate": true,
  "availableRegions": ["서울", "경기"],
  "desiredSalary": 120000,
  "introduction": "5년 경력의 간병사입니다. 환자분들을 정성껏 돌봐드립니다.",
  "status": "pending",
  "createdAt": "2026-01-20T10:00:00.000Z",
  "updatedAt": "2026-01-20T10:00:00.000Z"
}
```

## 🔍 쿼리 예시

### TypeScript (웹)
```typescript
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';

// 활성 간병사 조회
const q = query(
  collection(db, 'caregivers'),
  where('status', '==', 'active'),
  orderBy('createdAt', 'desc')
);

const snapshot = await getDocs(q);
const caregivers = snapshot.docs.map(doc => ({
  ...doc.data(),
  id: doc.id
} as Caregiver));
```

## 📌 주의사항

1. **전화번호 형식**: "010-XXXX-XXXX" 형식으로 저장
2. **경력**: 숫자 타입 (년 단위, 예: 5, 10)
3. **자격증**: boolean 타입 (true: 보유, false: 미보유)
4. **가능 지역**: 배열 형식 (예: ["서울", "경기", "인천"])
5. **status 값**: "pending" (기본값), "active", "inactive"
6. **날짜**: ISO 8601 형식 문자열

## 🔄 상태 관리

### status 필드 값
- `pending`: 등록 대기 중 (기본값) - 관리자 승인 대기
- `active`: 활동 중 - 승인 완료, 매칭 가능
- `inactive`: 비활성 - 휴면 또는 거부됨

## 🔐 보안 규칙 (Firestore Security Rules)

```javascript
match /caregivers/{caregiverId} {
  // 읽기: 인증된 사용자만
  allow read: if request.auth != null;
  
  // 생성: 인증된 사용자만 (자신의 데이터)
  allow create: if request.auth != null;
  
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
// 지역별 간병사 수
const seoulCaregivers = await getDocs(
  query(
    collection(db, 'caregivers'),
    where('availableRegions', 'array-contains', '서울'),
    where('status', '==', 'active')
  )
);

// 자격증 보유 간병사
const certifiedCaregivers = await getDocs(
  query(
    collection(db, 'caregivers'),
    where('hasCertificate', '==', true),
    where('status', '==', 'active')
  )
);
```
