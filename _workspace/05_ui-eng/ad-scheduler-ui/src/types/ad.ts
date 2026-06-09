import type { MediaCode } from './common';

// 백엔드 AdStatus enum 대응
export type AdStatus = 'ENABLED' | 'PAUSED';

// 백엔드 BidRequest 대응
export type BidType = 'CPC' | 'CPM' | 'CPA';
export interface BidRequest {
  bidAmount: number; // long (정수, 통화 최소 단위)
  bidType: BidType;
}

// 백엔드 BudgetRequest 대응
export type BudgetType = 'DAILY' | 'TOTAL';
export interface BudgetRequest {
  amount: number; // long (정수, 통화 최소 단위)
  budgetType: BudgetType;
}

// 백엔드 AdResult 대응
export interface AdResult {
  success: boolean;
  message: string;
  timestamp: string; // ISO LocalDateTime 문자열
}

// 광고 운영 화면 탭
export type OperationTab = 'campaign' | 'adgroup' | 'ad';

// 운영 테이블 행 (3개 탭 공통 구조, 탭에 따라 일부 필드만 사용)
export interface AdItem {
  id: number;
  syncAt: string; // 'YYYY-MM-DD HH:mm'
  status: AdStatus; // 규칙 on/off 토글 상태
  media: MediaCode;
  campaignName: string;
  adGroupName?: string; // adgroup/ad 탭에서만
  adName?: string; // ad 탭에서만
  ruleCount: number;
  bidName: string; // '-' 가능
  bidPrice: number | null; // 미설정 시 null
  budget: number | null; // 미설정 시 null
}
