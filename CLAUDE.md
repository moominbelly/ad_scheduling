# CLAUDE.md

## 하네스: 광고 스케줄러 (Ad Scheduler)

**목표:** Java 17 / Spring Boot 3.x 기반 사내 광고 스케줄링 시스템의 백엔드 어댑터 레이어와 관리 UI를 7개 에이전트 파이프라인으로 구현한다.

**트리거:** 광고 스케줄러 구현, 백엔드 설계, UI 구현, 테스트 작성, 보안 검토, 재실행, 부분 수정 등 관련 작업 요청 시 `ad-scheduler-build` 스킬을 사용하라. 단순 질문은 직접 응답 가능.

**변경 이력:**
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-06-01 | 초기 구성 | 전체 | Phase 1 구현 시작 |
| 2026-06-01 | 단계별 실행 지원 추가 | skills/ad-scheduler-build/SKILL.md | 전체 실행 외 Step 단독/연속 실행 요청 지원 |
| 2026-06-01 | UI 에이전트 2화면 구조로 변경 | agents/ui-architect.md, agents/ui-engineer.md | index.html 단일 화면 → ad-operation.html + rule-management.html 2화면, Admin System 레이아웃 기반, 외부 CSS 제거(인라인 통합) |
| 2026-06-01 | 전체 기술 스택 반영 감사 및 에이전트 업데이트 | agents/6개 전체 | React/TypeScript/Vite(UI), Redis/Kafka/S3 인터페이스(백엔드), AWS·DB·인프라 보안 체크(Security), TypeScript 타입 계약·Vite 구조 검증(QA) |
