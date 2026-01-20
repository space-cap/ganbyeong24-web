# 간병24 웹 플랫폼 🏥

> 믿을 수 있는 간병 매칭 서비스

간병24는 간병이 필요한 환자와 전문 간병사를 연결하는 웹 플랫폼입니다. 안드로이드 앱과 완벽하게 통합되어 일관된 사용자 경험을 제공합니다.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-10-FFCA28?logo=firebase)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

---

## 📋 목차

- [주요 기능](#-주요 기능)
- [기술 스택](#-기술-스택)
- [시작하기](#-시작하기)
- [프로젝트 구조](#-프로젝트-구조)
- [환경 변수](#-환경-변수)
- [개발 가이드](#-개발-가이드)
- [배포](#-배포)
- [데이터 모델](#-데이터-모델)
- [라이선스](#-라이선스)

---

## ✨ 주요 기능

### 🌐 공개 페이지
- **홈페이지**: 서비스 소개 및 주요 기능 안내
- **간병 신청**: 환자 정보 입력 및 간병 요청
- **간병사 등록**: 간병사 지원 및 정보 등록

### 🔐 관리자 대시보드
- **실시간 통계**: 간병 신청 및 간병사 현황 모니터링
- **간병 신청 관리**: 신청 목록 조회, 필터링, 검색, 상태 변경
- **간병사 관리**: 간병사 목록 조회, 승인/거부, 상태 관리
- **Firebase Authentication**: 안전한 관리자 인증

### 🎨 UI/UX
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 완벽 지원
- **재사용 가능한 컴포넌트**: Button, Input, Modal, Table 등
- **다크 모드 지원**: 사용자 선호도에 따른 테마 전환
- **접근성**: WCAG 2.1 AA 준수

---

## 🛠 기술 스택

### Frontend
- **React 19**: 최신 React 기능 활용
- **TypeScript 5.6**: 타입 안정성 및 개발 생산성
- **Vite 5**: 빠른 개발 서버 및 빌드
- **Tailwind CSS v4**: 유틸리티 우선 CSS 프레임워크
- **React Router v6**: 클라이언트 사이드 라우팅

### Backend & Database
- **Firebase Firestore**: NoSQL 클라우드 데이터베이스
- **Firebase Authentication**: 사용자 인증 및 권한 관리
- **Firebase Hosting**: 정적 웹사이트 호스팅

### 상태 관리 & 폼
- **Zustand**: 경량 상태 관리
- **React Hook Form**: 고성능 폼 관리
- **Zod**: 스키마 검증

### 개발 도구
- **ESLint**: 코드 품질 관리
- **Prettier**: 코드 포맷팅
- **Git**: 버전 관리

---

## 🚀 시작하기

### 사전 요구사항
- Node.js 18.x 이상
- npm 또는 yarn
- Firebase 프로젝트 (Firestore, Authentication 활성화)

### 설치

1. **저장소 클론**
```bash
git clone https://github.com/your-username/ganbyeong24-web.git
cd ganbyeong24-web
```

2. **의존성 설치**
```bash
npm install
```

3. **환경 변수 설정**
```bash
cp .env.example .env
```

`.env` 파일을 열고 Firebase 설정 정보를 입력하세요.

4. **개발 서버 실행**
```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 확인하세요.

---

## 📁 프로젝트 구조

```
ganbyeong24-web/
├── public/                 # 정적 파일
├── src/
│   ├── components/        # 재사용 가능한 컴포넌트
│   │   ├── ui/           # UI 컴포넌트 (Button, Input, Modal 등)
│   │   └── auth/         # 인증 관련 컴포넌트
│   ├── pages/            # 페이지 컴포넌트
│   │   ├── public/       # 공개 페이지
│   │   └── admin/        # 관리자 페이지
│   ├── layouts/          # 레이아웃 컴포넌트
│   ├── contexts/         # React Context
│   ├── hooks/            # 커스텀 훅
│   ├── services/         # API 서비스
│   ├── schemas/          # Zod 스키마
│   ├── types/            # TypeScript 타입 정의
│   ├── lib/              # 유틸리티 함수
│   ├── router/           # 라우터 설정
│   └── main.tsx          # 앱 진입점
├── docs/                  # 문서
│   ├── data-models/      # 데이터 모델 문서
│   └── PRD_Web_Platform.md
├── .env.example          # 환경 변수 예시
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🔐 환경 변수

`.env` 파일에 다음 환경 변수를 설정하세요:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Firebase Console에서 프로젝트 설정을 확인하여 값을 입력하세요.

---

## 💻 개발 가이드

### 개발 서버 실행
```bash
npm run dev
```

### 프로덕션 빌드
```bash
npm run build
```

### 빌드 미리보기
```bash
npm run preview
```

### 코드 린팅
```bash
npm run lint
```

### 타입 체크
```bash
npm run type-check
```

---

## 🌐 배포

### Firebase Hosting

1. **Firebase CLI 설치**
```bash
npm install -g firebase-tools
```

2. **Firebase 로그인**
```bash
firebase login
```

3. **Firebase 프로젝트 초기화**
```bash
firebase init hosting
```

4. **빌드 및 배포**
```bash
npm run build
firebase deploy
```

### Vercel

1. **Vercel CLI 설치**
```bash
npm install -g vercel
```

2. **배포**
```bash
vercel
```

---

## 📊 데이터 모델

### CareRequest (간병 신청)
```typescript
interface CareRequest {
  id: string;
  userId: string;
  patientName: string;
  guardianName: string;
  patientCondition: string;
  careStartDate: string; // "YYYY-MM-DD"
  careEndDate: string; // "YYYY-MM-DD"
  location: string;
  patientPhoneNumber?: string | null;
  guardianPhoneNumber: string;
  status: 'pending' | 'consulting' | 'matched' | 'cancelled';
  createdAt: any; // Firebase Timestamp
  updatedAt?: string;
  adminNotes?: string;
}
```

### Caregiver (간병사)
```typescript
interface Caregiver {
  id: string;
  name: string;
  phone: string;
  experience: number; // 년 단위
  hasCertificate: boolean;
  availableRegions: string[];
  desiredSalary: number;
  introduction: string;
  status: 'pending' | 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  adminNotes?: string;
}
```

자세한 데이터 모델은 [docs/data-models](./docs/data-models/) 폴더를 참조하세요.

---

## 🎯 주요 컴포넌트

### UI 컴포넌트
- **Button**: 다양한 스타일과 크기 지원
- **Input**: 폼 입력 필드 (에러 메시지 포함)
- **Modal**: 모달 다이얼로그
- **Table**: 데이터 테이블 (정렬, 페이지네이션)
- **Select**: 드롭다운 선택
- **Toast**: 알림 메시지
- **Loading**: 로딩 스피너

### 페이지
- **HomePage**: 서비스 소개
- **CareRequestPage**: 간병 신청 폼
- **CaregiverRegisterPage**: 간병사 등록 폼
- **DashboardPage**: 관리자 대시보드
- **CareRequestsPage**: 간병 신청 관리
- **CaregiversPage**: 간병사 관리

---

## � 보안

- **Firebase Authentication**: 안전한 사용자 인증
- **Protected Routes**: 관리자 전용 페이지 보호
- **Firestore Security Rules**: 데이터 접근 제어
- **환경 변수**: 민감한 정보 보호

---

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해주세요.

- **프로젝트 링크**: [https://github.com/your-username/ganbyeong24-web](https://github.com/your-username/ganbyeong24-web)
- **안드로이드 앱**: [ganbyeong24-android](https://github.com/your-username/ganbyeong24-android)

---

<div align="center">

**Made with ❤️ by Ganbyeong24 Team**

[홈페이지](https://ganbyeong24.web.app) · [문서](./docs) · [이슈 제보](https://github.com/your-username/ganbyeong24-web/issues)

</div>
