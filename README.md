# 간병24 웹 플랫폼

> 믿을 수 있는 간병 매칭 서비스

간병24 모바일 앱의 기능을 웹으로 확장하여 접근성을 높이고, 관리자 페이지를 통해 효율적인 매칭 서비스를 제공합니다.

## 📋 프로젝트 개요

### 목표
1. **간병 신청 웹페이지**: 누구나 쉽게 간병 서비스를 신청할 수 있는 공개 웹사이트
2. **관리자 대시보드**: Firebase 데이터를 실시간으로 조회하고 관리할 수 있는 내부 시스템

## 🛠 기술 스택

- **Framework**: React 19 + Vite 5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Form**: React Hook Form + Zod
- **State Management**: Zustand
- **Backend**: Firebase (Firestore, Authentication)
- **Build Tool**: Vite

## 🚀 시작하기

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn

### 설치

```bash
# 저장소 클론
git clone <repository-url>
cd ganbyeong24-web

# 의존성 설치
npm install
```

### 환경 변수 설정

1. `.env.example` 파일을 복사하여 `.env` 파일 생성:
```bash
cp .env.example .env
```

2. `.env` 파일에 Firebase 설정 정보 입력:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 개발 서버 실행

```bash
npm run dev
```

개발 서버가 `http://localhost:5173`에서 실행됩니다.

### 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 프리뷰

```bash
npm run preview
```

## 📁 프로젝트 구조

```
src/
├── components/        # 재사용 가능한 UI 컴포넌트
│   ├── ui/           # 기본 UI 컴포넌트 (Button, Input 등)
│   └── common/       # 공통 컴포넌트 (Header, Footer 등)
├── pages/            # 페이지 컴포넌트
│   ├── public/       # 공개 페이지
│   └── admin/        # 관리자 페이지
├── layouts/          # 레이아웃 컴포넌트
├── hooks/            # 커스텀 훅
├── utils/            # 유틸리티 함수
├── types/            # TypeScript 타입 정의
├── config/           # 설정 파일
├── store/            # Zustand 스토어
├── lib/              # 외부 라이브러리 설정
└── router/           # 라우팅 설정
```

## 🗺 라우트 구조

### 공개 페이지
- `/` - 홈페이지
- `/care-request` - 간병 신청
- `/caregiver-register` - 간병사 등록

### 관리자 페이지
- `/admin/login` - 관리자 로그인
- `/admin/dashboard` - 대시보드
- `/admin/care-requests` - 간병 신청 관리
- `/admin/caregivers` - 간병사 관리

## 📚 문서

- [PRD (Product Requirements Document)](./docs/PRD_Web_Platform.md)
- [데이터 모델](./docs/data-models/)

## 🔧 개발 가이드

### 코드 스타일

- ESLint를 사용하여 코드 품질 유지
- Prettier를 사용하여 코드 포맷팅 (권장)

### 커밋 컨벤션

```
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅, 세미콜론 누락 등
refactor: 코드 리팩토링
test: 테스트 코드 추가
chore: 빌드 업무 수정, 패키지 매니저 수정 등
```

## 📝 개발 로드맵

- [x] Phase 1: 기본 구조 설정
- [ ] Phase 2: 공개 웹사이트 개발
- [ ] Phase 3: 관리자 대시보드 개발
- [ ] Phase 4: 고도화
- [ ] Phase 5: 배포 및 테스트

## 📄 라이선스

Private Project

## 📞 문의

프로젝트 관련 문의사항이 있으시면 언제든지 연락 주세요!

