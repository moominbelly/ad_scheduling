# Security Review 승인

검토 일시: 2026-06-01
검토 에이전트: security-reviewer

## 체크리스트 결과
| 항목 | 결과 |
|------|------|
| A. 백엔드 구현체 | 이상 없음 |
| B. 테스트 코드 | 이상 없음 |
| C. React/TS UI | 이상 없음 |
| D. 설정 파일 | 이상 없음 |

## 검토 대상 (실파일 기준)
| 영역 | 파일 |
| --- | --- |
| 백엔드 | `02_engineer/NaverAdAdapter.java`, `KakaoAdAdapter.java`, `GoogleAdAdapter.java`, `MetaAdAdapter.java` |
| 테스트 | `03_test/NaverAdAdapterTest.java`, `KakaoAdAdapterTest.java`, `GoogleAdAdapterTest.java`, `MetaAdAdapterTest.java`, `TokenCacheRepositoryTest.java`, `AdScheduleEventPublisherTest.java`, `AdStorageServiceTest.java` |
| UI | `05_ui-eng/ad-scheduler-ui/src/**` (React/TS), `.gitignore`, `.env.example`, `vite-env.d.ts` |

## 상세 검토 내역

### A. 백엔드 구현체 (어댑터 4종)
- A1: 토큰/API Key 하드코딩 없음. 상수는 `PLATFORM_TYPE`, `BASE_ENDPOINT`(공개 엔드포인트 URL)뿐. 토큰은 `tokenRepository.getToken(PLATFORM_TYPE)` 런타임 조회.
- A2: `log.*` 에 token 변수 미출력. 로그 인자는 adId/status/amount/budgetType/bidAmount/bidType 등 비민감 값만. "토큰값은 절대 로그에 출력하지 않는다" 주석 명시.
- A3: AWS 자격증명(accessKeyId/secretAccessKey) 리터럴 없음.
- A4: Redis 비밀번호 없음 (TokenCacheRepository Phase 2 stub).
- A5: Kafka SASL 자격증명 없음 (AdScheduleEventPublisher Phase 2 stub).
- A6: MySQL 비밀번호 없음.
- A7: Authorization 헤더는 12개 메서드(4 어댑터 × 3 메서드) 모두 `Authorization: Bearer {token} ← 실제 구현 시 추가` TODO 주석 상태. Phase 1 미구현 정상.
- A8: catch 블록은 `e.getMessage()` 만 `AdResult.failure()` 로 반환. 토큰 변수가 예외 메시지에 포함되지 않음.

### B. 테스트 코드 (7개)
- B1: 토큰은 더미값 `"test-token"` 사용(Naver/Kakao/Google/Meta 4개 테스트 동일, `AD_ID="ad-001"`). 실 토큰 없음.
- B2: AWS/Redis/Kafka/S3 테스트는 전부 `@Disabled` Phase 2 stub 으로 실 자격증명 없음.
- B3: 어설션은 `result.isSuccess()` / `getMessage().contains("토큰")` 만 검증. 민감 데이터 노출 없음.

### C. React/TypeScript UI (ad-scheduler-ui/src/)
- C1: 소스 내 자격증명 하드코딩 없음.
- C2: `dangerouslySetInnerHTML` 미사용.
- C3: `innerHTML =` 패턴 미사용.
- C4: localStorage/sessionStorage 미사용.
- C5: 환경변수는 `import.meta.env.VITE_API_BASE_URL` / `VITE_API_TOKEN` 패턴으로 처리. 인증 토큰 인터셉터도 환경변수 기반으로 주석 처리됨.
- C6: `.gitignore` 에 `.env`, `.env.*`, `!.env.example` 포함.
- C7: API URL 은 `import.meta.env.VITE_API_BASE_URL ?? '/api'` 환경변수 기반.

### D. 설정 파일
- D1: UI `.gitignore` 가 `.env`/`.env.*` 제외, `.env.example` 만 허용. 백엔드 application.yml 은 Phase 1 워크스페이스에 미존재(stub 단계, 정상).
- D2: application.yml 부재로 하드코딩 대상 없음.

## Phase 2 보안 권고 (비차단)
1. 실제 HTTP 호출 구현 시 Authorization 토큰이 디버그 로그/예외 스택트레이스/HTTP 클라이언트 로깅으로 유출되지 않도록 마스킹 필터 적용.
2. `e.getMessage()` 를 그대로 `AdResult.failure()` 에 노출하는 경로는, 외부 API 응답에 식별자/토큰이 섞일 수 있으므로 메시지 정제(sanitize) 후 반환 권장.
3. UI `.gitignore` 에 `*.key`, `*.pem` 패턴 추가 권장(현재 `.env` 계열만 제외).
4. Redis/Kafka/MySQL/S3 자격증명은 환경변수 또는 시크릿 매니저(AWS Secrets Manager 등)로 주입하고 application.yml 평문 저장 금지.
5. VITE_* 환경변수는 빌드 시 클라이언트 번들에 노출되므로, 장기 비밀 토큰은 프런트엔드가 아닌 백엔드 프록시 경유 처리 권장.

## 승인
QA 진행 승인
