---
name: ad-scheduler-build
description: >
  광고 스케줄링 시스템(Ad Scheduler) Phase 1 구현을 7개 에이전트 파이프라인으로 실행한다.
  전체 실행: "광고 스케줄러 만들어줘", "Phase 1 실행", "전체 다 해줘", "처음부터 끝까지".
  단계별 실행: "Step 1만", "아키텍트만", "인터페이스 설계만", "Step 2만", "stub 구현만", "백엔드 구현만",
    "Step 3만", "테스트만 작성해줘", "Step 4만", "UI 설계만", "Step 5만", "UI 구현만", "HTML 만들어줘",
    "Step 6만", "보안 검토만 해줘", "Step 7만", "QA만 해줘", "최종 검토만".
  연속 실행: "Step 2부터 끝까지", "백엔드 이후 전부", "UI부터 끝까지".
  재실행: "다시 실행", "재실행", "백엔드만 다시", "UI만 다시", "테스트 코드 보완", "보안 검토 다시".
  이 스킬을 반드시 사용할 것.
---

## 실행 모드: 하이브리드 파이프라인

| Phase | 단계 | 모드 |
|-------|------|------|
| Phase 1 | Step 1 → Step 2 | 서브 에이전트 순차 |
| Phase 2 | Step 3 + Step 4 | 서브 에이전트 병렬 |
| Phase 3 | Step 5 | 서브 에이전트 순차 |
| Phase 4 | Step 6 → Step 7 | 서브 에이전트 순차 (게이트) |

## Phase 0: 컨텍스트 확인 및 실행 모드 결정

### Step 0-1. 실행 범위 파악

사용자 요청에서 실행할 단계를 결정한다:

| 사용자 표현 | 실행 범위 |
|------------|----------|
| "전체", "처음부터", "다 해줘", "Phase 1 실행" | Step 1 → 7 전체 |
| "Step 1만", "아키텍트만", "인터페이스 설계만" | Step 1 단독 |
| "Step 2만", "stub 구현만", "백엔드 구현만" | Step 2 단독 |
| "Step 3만", "테스트만 작성" | Step 3 단독 |
| "Step 4만", "UI 설계만", "화면 설계만" | Step 4 단독 |
| "Step 5만", "UI 구현만", "HTML 만들어줘" | Step 5 단독 |
| "Step 6만", "보안 검토만" | Step 6 단독 |
| "Step 7만", "QA만", "최종 검토만" | Step 7 단독 |
| "Step N부터 끝까지", "백엔드 이후 전부" | Step N → 7 연속 |

### Step 0-2. 의존성 확인

단독 실행 요청 시, 해당 단계의 입력 의존 파일이 존재하는지 확인한다:

| 실행 단계 | 필요한 선행 파일 | 없을 때 |
|----------|----------------|---------|
| Step 2 | `_workspace/01_architect/AdPlatformAdapter.java` | "Step 1 먼저 실행 필요" 안내 |
| Step 3 | `_workspace/02_engineer/NaverAdAdapter.java` | "Step 2 먼저 실행 필요" 안내 |
| Step 4 | `_workspace/01_architect/AdPlatformAdapter.java` | "Step 1 먼저 실행 필요" 안내 |
| Step 5 | `_workspace/04_ui-arch/design-spec.md` | "Step 4 먼저 실행 필요" 안내 |
| Step 6 | `_workspace/02_engineer/`, `_workspace/03_test/`, `_workspace/05_ui-eng/` | 누락 단계 안내 |
| Step 7 | `_workspace/06_security/approved.md` | "Step 6 승인 필요" 안내 |

선행 파일이 없으면 사용자에게 상황을 안내하고, 선행 단계를 먼저 실행할지 확인한다.

### Step 0-3. 기존 산출물 처리

- 해당 단계 `_workspace/` 이미 존재 + 단독/부분 재실행 요청 → 기존 파일 유지, 덮어쓰기
- 완전히 새 요청(처음부터 전체 재실행) → `_workspace/`를 `_workspace_prev/`로 이동 후 실행

## Phase 1: 백엔드 파이프라인

**실행 모드:** 서브 에이전트 순차

### Step 1: Backend Architect

에이전트 정의: `.claude/agents/backend-architect.md` 파일을 읽어서 프롬프트 구성.

```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
    [backend-architect.md 전체 내용]

    프로젝트 컨텍스트:
    - 패키지: com.adscheduler.adapter
    - 매체: 네이버, 카카오, 구글, 메타
    - 제어항목: 광고 ON/OFF(AdStatus), 예산변경(BudgetRequest), 입찰가변경(BidRequest)
    - Java 17 / Spring Boot 3.x / Lombok
    - Entity 생성 금지 (기존 DB 사용)

    작업 시작. _workspace/01_architect/ 에 파일 저장.
  """
)
```

Step 1 완료 조건: `_workspace/01_architect/AdPlatformAdapter.java` 존재

### Step 2: Backend Engineer

Step 1 완료 확인 후 실행. `_workspace/01_architect/` 파일 내용을 프롬프트에 포함.

```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
    [backend-engineer.md 전체 내용]

    다음 파일들을 읽고 구현체 stub을 완성하라:
    [_workspace/01_architect/ 각 파일 내용 첨부]

    _workspace/02_engineer/ 에 파일 저장.
  """
)
```

Step 2 완료 조건: `_workspace/02_engineer/NaverAdAdapter.java` 등 4개 파일 존재

## Phase 2: 병렬 실행

**실행 모드:** 서브 에이전트 병렬 (run_in_background: true)

Step 2 완료 후 Step 3, Step 4를 동시 실행:

### Step 3: Test Engineer (백그라운드)
```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  run_in_background: true,
  prompt: """
    [test-engineer.md 전체 내용]
    [_workspace/01_architect/, _workspace/02_engineer/ 파일 내용]
    _workspace/03_test/ 에 파일 저장.
  """
)
```

### Step 4: UI Architect (백그라운드)
```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  run_in_background: true,
  prompt: """
    [ui-architect.md 전체 내용]
    디자인 시스템: .claude/skills/ad-scheduler-build/references/design-system.md 참조
    [_workspace/01_architect/model/ 파일 내용]
    _workspace/04_ui-arch/ 에 설계 명세서 저장.
  """
)
```

**에러 핸들링:** Step 3 또는 Step 4 중 하나 실패 시, 성공한 결과는 보존하고 실패한 것만 1회 재시도.

## Phase 3: UI 구현

**실행 모드:** 서브 에이전트 순차

Step 4 완료 조건 확인 (`_workspace/04_ui-arch/design-spec.md` 존재) 후:

### Step 5: UI Engineer
```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
    [ui-engineer.md 전체 내용]
    디자인 시스템: .claude/skills/ad-scheduler-build/references/design-system.md 참조
    [_workspace/04_ui-arch/design-spec.md 내용]
    _workspace/05_ui-eng/ 에 index.html, style.css, app.js 저장.
  """
)
```

## Phase 4: 검증 게이트

**실행 모드:** 서브 에이전트 순차

### Step 6: Security Reviewer (필수 게이트)

Step 3, Step 5 완료 확인 후:
```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
    [security-reviewer.md 전체 내용]
    [_workspace/02_engineer/ 파일 내용]
    [_workspace/03_test/ 파일 내용]
    [_workspace/05_ui-eng/ 파일 내용]
    _workspace/06_security/ 에 결과 저장.
  """
)
```

`_workspace/06_security/approved.md` 존재 확인:
- **승인**: Step 7 진행
- **미승인**: `_workspace/06_security/issues.md` 읽기 → 해당 에이전트(Step 2 또는 Step 5) 재호출 → Step 6 재실행 (최대 2회)

### Step 7: QA (최종 게이트)

`_workspace/06_security/approved.md` 존재 확인 후:
```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
    [qa-agent.md 전체 내용]
    _workspace/ 전체 파일 목록과 내용 제공
    _workspace/07_qa/report.md 에 최종 보고서 저장.
  """
)
```

QA 재작업 항목 발견 시: 해당 에이전트만 재호출 후 Step 6 → Step 7 재실행.

## 데이터 전달 규칙

- 모든 중간 산출물: `_workspace/{번호}_{에이전트}/` 저장
- 에이전트 간 데이터: 파일 기반 전달 (이전 단계 파일을 다음 단계 프롬프트에 포함)
- `_workspace/` 보존 (사후 검증·감사 추적용)
- 최종 보고서: `_workspace/07_qa/report.md`

## 에러 핸들링

| 에러 상황 | 처리 |
|----------|------|
| 에이전트 산출물 미생성 | 1회 재시도 → 재실패 시 사용자에게 보고 후 중단 |
| Security 미승인 | 해당 에이전트 재호출 후 재검토 (최대 2회) |
| QA 재작업 요청 | 지정 에이전트만 재호출 후 Step 6→7 재실행 |
| 병렬 단계 하나 실패 | 성공한 단계 결과 보존, 실패 단계만 1회 재시도 |

## 완료 기준

- [ ] `_workspace/07_qa/report.md`에 "최종 승인" 기재
- [ ] `_workspace/06_security/approved.md` 존재
- [ ] Java 코드 4개 구현체 + 인터페이스 + 모델 전체 완성
- [ ] JUnit 5 테스트 4개 파일 완성
- [ ] HTML/CSS/JS 3개 파일 완성
- [ ] Phase 2 연동 TODO 목록 `_workspace/07_qa/report.md`에 정리

## 테스트 시나리오

**정상 흐름:**
1. `_workspace/` 없음 확인 → 초기 실행
2. Step 1 완료 → Step 2 진행
3. Step 2 완료 → Step 3 + Step 4 병렬 시작
4. Step 3, 4 완료 → Step 5 진행
5. Step 5 완료 → Step 6 (Security 게이트)
6. Security 승인 → Step 7 (QA 게이트)
7. QA 승인 → 완료 보고

**에러 흐름 (Security 미승인):**
1. Step 6 실행 → `issues.md` 생성
2. 이슈 파일 읽기 → 해당 에이전트 재호출
3. 수정 완료 → Step 6 재실행
4. 승인 → Step 7 진행

## 참고 파일

- 디자인 시스템: `references/design-system.md` (UI 에이전트 호출 시 항상 포함)
- 에이전트 정의: `.claude/agents/[name].md` (각 에이전트 호출 전 읽기)
