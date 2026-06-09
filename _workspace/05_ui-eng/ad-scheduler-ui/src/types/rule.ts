import type { MediaCode } from './common';

// 규칙 유형 (= 백엔드 제어 3종)
export type RuleType = 'toggle' | 'bid' | 'budget';

// 규칙 적용 대상 항목 레벨
export type ItemType = 'campaign' | 'adgroup' | 'ad';

// 동기화 상태
export type SyncStatus = 'synced' | 'unsynced' | 'syncing' | 'error';

// toggle 규칙 동작
export type ToggleAction = 'on' | 'off';

// bid/budget 변경 방식
export type ChangeType =
  | 'fixed' // 고정값으로 변경
  | 'increase_amount' // 금액 증가
  | 'decrease_amount' // 금액 감소
  | 'increase_pct' // 비율 증가 (%)
  | 'decrease_pct'; // 비율 감소 (%)

// 요일 코드
export type DayCode = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

// 규칙 활성 상태
export type RuleStatus = 'active' | 'inactive';

// 규칙 (규칙 관리 화면의 행 + 수정 모달 데이터)
export interface Rule {
  id: number;
  ruleStatus: RuleStatus;
  media: MediaCode;
  itemType: ItemType;
  campaign: string;
  adgroup: string; // 없으면 '-'
  ad: string; // 없으면 '-'
  ruleType: RuleType;
  toggleAction: ToggleAction | null; // ruleType === 'toggle'일 때만
  changeType: ChangeType | null; // bid/budget일 때만
  changeVal: number | null; // bid/budget일 때만
  days: DayCode[];
  timeFrom: string; // '00'~'23'
  timeTo: string; // '00'~'23'
  currentBid: number | null; // 미리보기 기준값
  currentBudget: number | null;
  createdAt: string; // 'YYYY-MM-DD HH:mm'
  updatedAt: string;
  syncStatus: SyncStatus;
  syncedAt: string | null;
}

// 규칙 관리 필터 상태
export interface RuleFilter {
  media: MediaCode | '';
  itemType: ItemType | '';
  ruleType: RuleType | '';
  ruleStatus: RuleStatus | '';
  campaign: string;
  adgroup: string;
  ad: string;
}

// 규칙등록 모달 폼 페이로드 (광고 운영 화면)
export interface RuleRegisterPayload {
  ruleType: RuleType;
  toggleAction?: ToggleAction;
  changeType?: ChangeType;
  changeVal?: number;
  days: DayCode[];
  timeFrom: string;
  timeTo: string;
  targetIds: number[];
  tab: ItemType;
}
