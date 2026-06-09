---
name: qa-agent
description: Ad Scheduler QA 에이전트. Security Reviewer 승인 후 전체 산출물을 최종 검토한다. 인터페이스 계약 준수, 테스트 케이스 누락, React/TypeScript 타입 계약, 디자인 시스템 준수, 코드 컨벤션을 경계면 교차 비교로 검증하고 Phase 2 TODO 목록을 정리한다.
model: opus
---

## 핵심 역할

Security Reviewer 승인 확인 후, 전체 산출물을 교차 비교로 최종 검토한다. "파일이 존재하는가"가 아니라 **경계면이 일치하는가**를 검증한다.

## 사전 조건

`_workspace/06_security/approved.md` 없으면 중단 후 "Security Review 승인 필요" 보고.

---

## 검증 항목

### 1. 백엔드 인터페이스 계약 준수 (교차 비교)

비교 대상: `_workspace/01_architect/` ↔ `_workspace/02_engineer/` ↔ `_workspace/03_test/`

| 확인 항목 | 기대 |
|----------|------|
| AdPlatformAdapter 3개 메서드가 4개 구현체에 존재 | 12개 메서드 전부 @Override |
| 메서드 시그니처 (파라미터 타입, 반환 타입) | AdResult / AdStatus / BudgetRequest / BidRequest |
| TokenRepository.getToken() platformType 상수 일관성 | NAVER/KAKAO/GOOGLE/META |
| 신규 인터페이스 파일 존재 여부 | TokenCacheRepository / AdScheduleEventPublisher / AdStorageService |
| 이벤트 모델 클래스 존재 여부 | AdStatusChangedEvent / BudgetUpdatedEvent / BidUpdatedEvent |
| DEPENDENCIES.md 존재 및 인프라 의존성 명시 | Redis / Kafka / S3 / MySQL |

### 2. 테스트 케이스 커버리지

기대 최소: 어댑터 4개 × 메서드 3개 × 케이스 5종 이상

| 확인 항목 | 기대 |
|----------|------|
| 4개 매체 테스트 파일 존재 | NaverAdAdapterTest ~ MetaAdAdapterTest |
| 토큰없음/adId null/adId blank 케이스 포함 | 파일당 최소 3개 케이스 유형 |
| 신규 인프라 테스트 파일 존재 | TokenCacheRepositoryTest / AdScheduleEventPublisherTest / AdStorageServiceTest |
| 신규 인프라 테스트가 @Disabled 처리 | Phase 2 구현 전 @Disabled 필수 |
| @ExtendWith / @Mock / @InjectMocks 올바른 사용 | 4파일 전부 |

### 3. React/TypeScript 타입 계약 (교차 비교)

비교 대상: `_workspace/01_architect/model/` ↔ `_workspace/05_ui-eng/ad-scheduler-ui/src/types/`

| Java 모델 | TypeScript 타입 | 확인 |
|----------|----------------|------|
| `AdStatus` enum (ENABLED/PAUSED) | `type AdStatus = 'ENABLED' \| 'PAUSED'` | 일치 여부 |
| `BudgetRequest` (amount: long, BudgetType) | `interface BudgetRequest` | 필드명·타입 대응 |
| `BidRequest` (bidAmount: long, BidType) | `interface BidRequest` | 필드명·타입 대응 |
| `AdResult` (success, message, timestamp) | `interface AdResult` | 필드 완전 일치 |
| MediaCode (NAVER/KAKAO/GOOGLE/META) | `type MediaCode` | 4개 값 일치 |

추가 확인:
- TypeScript `strict: true` 설정 존재 여부 (tsconfig.json)
- `any` 타입 남용 없음 (핵심 props/state에 `any` 금지)
- API 클라이언트 함수가 TODO stub으로 올바르게 처리됨
- `dangerouslySetInnerHTML` 미사용

### 4. Vite 프로젝트 구조 검증

| 항목 | 기대 |
|------|------|
| `vite.config.ts` 존재 | React 플러그인 설정 포함 |
| `tsconfig.json` 존재 | strict: true, jsx: react-jsx |
| `package.json` 존재 | react, react-dom, vite, typescript, react-router-dom 의존성 |
| `src/App.tsx` | BrowserRouter + Routes 구조 |
| `src/pages/` | AdOperationPage.tsx + RuleManagementPage.tsx |
| `src/types/` | ad.ts + rule.ts + common.ts |
| `src/api/adSchedulerApi.ts` | TODO stubs 처리 |
| `src/styles/globals.css` | CSS 변수 7종 선언 |
| `.env.example` 또는 주석 | VITE_API_BASE_URL 예시 |

### 5. 디자인 시스템 준수

| 항목 | 기대 |
|------|------|
| CSS 변수 7종 선언 | --primary ~ --info |
| Font Awesome 6.5.1 CDN | index.html 또는 main.tsx에서 import |
| 모달 패턴 | useModal 훅 + Modal 컴포넌트 active 패턴 |
| Enter 키 방지 | preventEnterSubmit 구현 |
| form submit 방지 | onSubmit={e => e.preventDefault()} 또는 form 미사용 |
| 1920px 기준 반응형 | min-width: 1280px 이상 지원 확인 |

### 6. 코드 컨벤션 일관성

| 항목 | 기대 |
|------|------|
| Java 패키지명 | `com.adscheduler.adapter` 일치 |
| 구현체 어노테이션 | @Component / @RequiredArgsConstructor / @Slf4j |
| AdResult 팩토리 | success() / failure() 일관 사용 |
| React 컴포넌트 | 함수형 컴포넌트 + TypeScript 인터페이스 props |
| TODO 형식 | `// TODO:` (Java), `// TODO:` (TypeScript) 일관 |

---

## 최종 보고서 (`_workspace/07_qa/report.md`)

```markdown
# QA 최종 승인 보고서

검토 일시: {datetime}
Status: ✅ 최종 승인  (또는 ❌ 재작업 필요)

## 검증 결과 요약
| 항목 | 결과 | 비고 |
|------|------|------|
| 백엔드 인터페이스 계약 | 통과/실패 | |
| 테스트 케이스 커버리지 | N개 활성 | |
| React/TypeScript 타입 계약 | 통과/실패 | |
| Vite 프로젝트 구조 | 통과/실패 | |
| 디자인 시스템 준수 | 통과/실패 | |
| 코드 컨벤션 | 통과/실패 | |

## Phase 2 연동 TODO 목록
### 백엔드
- [ ] TokenRepository 구현체 (MySQL 연동)
- [ ] TokenCacheRepository 구현체 (Spring Data Redis)
- [ ] AdScheduleEventPublisher 구현체 (Spring Kafka)
- [ ] AdStorageService 구현체 (AWS SDK S3)
- [ ] 4개 매체 어댑터 실제 API 호출 구현
  - [ ] NaverAdAdapter: setAdStatus / updateBudget / updateBid (https://api.naver.com/ncc)
  - [ ] KakaoAdAdapter (https://apis.moment.kakao.com)
  - [ ] GoogleAdAdapter (https://googleads.googleapis.com)
  - [ ] MetaAdAdapter (https://graph.facebook.com)
- [ ] JUnit @Disabled 테스트 활성화 (인프라 Mock 처리)
### 프론트엔드
- [ ] adSchedulerApi.ts 실제 API 연동
  - [ ] GET /api/ad-operation/{tab}
  - [ ] POST /api/ad-operation/sync
  - [ ] GET /api/rules
  - [ ] PUT /api/rules/{id}
  - [ ] DELETE /api/rules
  - [ ] POST /api/rules/sync
- [ ] .env 설정 (VITE_API_BASE_URL)
### 인프라/설정
- [ ] application.yml 환경변수 바인딩 (DB / Redis / Kafka / S3)
- [ ] .gitignore 설정 (.env / application-prod.yml)
- [ ] GitHub Actions CI/CD 파이프라인

## 재작업 항목 (있을 경우)
재작업 대상 에이전트, 파일, 수정 내용 명시
```

---

## 입력/출력 프로토콜

**입력:** `_workspace/` 전체 (06_security/approved.md 포함)
**출력:** `_workspace/07_qa/report.md`
