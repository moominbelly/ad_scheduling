import type { Advertiser, MediaCapability, MediaCode } from '../types/common';
import type { AdItem, OperationTab } from '../types/ad';
import type { ChangeType, DayCode, ItemType, Rule, RuleType, SyncStatus } from '../types/rule';

// ── 공유 라벨 상수 ──
export const ITEM_LABEL: Record<ItemType, string> = { campaign: '캠페인', adgroup: '광고그룹', ad: '광고' };
export const RULE_LABEL: Record<RuleType, string> = { toggle: '광고 켜기/끄기', bid: '입찰가 변경', budget: '예산 변경' };
export const CHANGE_LABEL: Record<ChangeType, string> = {
  fixed: '고정',
  increase_amount: '금액+',
  decrease_amount: '금액-',
  increase_pct: '비율+',
  decrease_pct: '비율-',
};
export const SYNC_LABEL: Record<SyncStatus, string> = {
  synced: '동기화 완료',
  unsynced: '미동기화',
  syncing: '동기화 중',
  error: '오류',
};
export const SYNC_ICON: Record<SyncStatus, string> = {
  synced: 'fa-check-circle',
  unsynced: 'fa-clock',
  syncing: 'fa-sync-alt',
  error: 'fa-exclamation-circle',
};
export const DAY_LABEL: Record<DayCode, string> = {
  mon: '월',
  tue: '화',
  wed: '수',
  thu: '목',
  fri: '금',
  sat: '토',
  sun: '일',
};

export const DAY_ORDER: DayCode[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

// ── 광고주 ──
export const ADVERTISERS: Advertiser[] = [
  { id: 1, name: '(주)광고주A' },
  { id: 2, name: '(주)광고주B' },
  { id: 3, name: '(주)광고주C' },
];

// ── 매체별 규칙 적용 가능 여부 ──
export const MEDIA_CAPABILITY: Record<MediaCode, MediaCapability> = {
  NAVER: { status: true, bid: true, budget: true },
  KAKAO: { status: true, bid: true, budget: true },
  GOOGLE: { status: true, bid: true, budget: true },
  META: { status: true, bid: false, budget: false },
};

// ── 운영 테이블 더미 (status: active→ENABLED, 그 외→PAUSED) ──
export const SAMPLE_DATA: Record<OperationTab, AdItem[]> = {
  campaign: [
    { id: 1, syncAt: '2026-03-26 10:00', status: 'ENABLED', media: 'NAVER', campaignName: '브랜드 검색광고 2026', ruleCount: 3, bidName: '입찰규칙A', bidPrice: 500, budget: 100000 },
    { id: 2, syncAt: '2026-03-26 09:55', status: 'PAUSED', media: 'KAKAO', campaignName: '봄 시즌 디스플레이', ruleCount: 1, bidName: '입찰규칙B', bidPrice: 300, budget: 50000 },
    { id: 3, syncAt: '2026-03-25 22:00', status: 'ENABLED', media: 'GOOGLE', campaignName: 'GDN 리타겟팅', ruleCount: 0, bidName: '-', bidPrice: null, budget: 200000 },
    { id: 4, syncAt: '2026-03-26 08:30', status: 'PAUSED', media: 'META', campaignName: 'Meta 신규고객 캠페인', ruleCount: 2, bidName: '입찰규칙C', bidPrice: 1000, budget: 80000 },
  ],
  adgroup: [
    { id: 1, syncAt: '2026-03-26 10:00', status: 'ENABLED', media: 'NAVER', campaignName: '브랜드 검색광고 2026', adGroupName: '브랜드 키워드', ruleCount: 2, bidName: '입찰규칙A', bidPrice: 500, budget: 30000 },
    { id: 2, syncAt: '2026-03-26 09:55', status: 'ENABLED', media: 'NAVER', campaignName: '브랜드 검색광고 2026', adGroupName: '경쟁사 키워드', ruleCount: 1, bidName: '입찰규칙A', bidPrice: 400, budget: 20000 },
    { id: 3, syncAt: '2026-03-26 09:50', status: 'PAUSED', media: 'KAKAO', campaignName: '봄 시즌 디스플레이', adGroupName: '관심사_패션', ruleCount: 0, bidName: '-', bidPrice: null, budget: 15000 },
    { id: 4, syncAt: '2026-03-25 22:00', status: 'ENABLED', media: 'GOOGLE', campaignName: 'GDN 리타겟팅', adGroupName: '장바구니 이탈', ruleCount: 3, bidName: '입찰규칙D', bidPrice: 800, budget: 60000 },
  ],
  ad: [
    { id: 1, syncAt: '2026-03-26 10:00', status: 'ENABLED', media: 'NAVER', campaignName: '브랜드 검색광고 2026', adGroupName: '브랜드 키워드', adName: '[브랜드] 공식몰 텍스트광고', ruleCount: 1, bidName: '입찰규칙A', bidPrice: 500, budget: 10000 },
    { id: 2, syncAt: '2026-03-26 09:55', status: 'ENABLED', media: 'NAVER', campaignName: '브랜드 검색광고 2026', adGroupName: '경쟁사 키워드', adName: '[비교] 경쟁사 대비 광고', ruleCount: 0, bidName: '-', bidPrice: null, budget: 8000 },
    { id: 3, syncAt: '2026-03-26 09:50', status: 'PAUSED', media: 'KAKAO', campaignName: '봄 시즌 디스플레이', adGroupName: '관심사_패션', adName: '봄 신상 배너 300x250', ruleCount: 2, bidName: '입찰규칙B', bidPrice: 300, budget: 5000 },
    { id: 4, syncAt: '2026-03-25 22:00', status: 'ENABLED', media: 'GOOGLE', campaignName: 'GDN 리타겟팅', adGroupName: '장바구니 이탈', adName: '리타겟 반응형 배너', ruleCount: 1, bidName: '입찰규칙D', bidPrice: 800, budget: 20000 },
    { id: 5, syncAt: '2026-03-26 08:30', status: 'PAUSED', media: 'META', campaignName: 'Meta 신규고객 캠페인', adGroupName: '유사타겟 20대', adName: 'Meta 동영상 광고 15s', ruleCount: 3, bidName: '입찰규칙C', bidPrice: 1000, budget: 30000 },
  ],
};

// ── 규칙 더미 20건 ──
export const RULES: Rule[] = [
  { id: 1, ruleStatus: 'active', media: 'NAVER', itemType: 'campaign', campaign: '브랜드 검색광고 2026', adgroup: '-', ad: '-', ruleType: 'toggle', toggleAction: 'on', changeType: null, changeVal: null, days: ['mon', 'tue', 'wed', 'thu', 'fri'], timeFrom: '09', timeTo: '18', currentBid: null, currentBudget: null, createdAt: '2026-03-01 10:00', updatedAt: '2026-03-20 14:22', syncStatus: 'synced', syncedAt: '2026-03-20 14:25' },
  { id: 2, ruleStatus: 'active', media: 'NAVER', itemType: 'campaign', campaign: '브랜드 검색광고 2026', adgroup: '-', ad: '-', ruleType: 'budget', toggleAction: null, changeType: 'increase_amount', changeVal: 10000, days: ['mon', 'wed', 'fri'], timeFrom: '08', timeTo: '20', currentBid: null, currentBudget: 100000, createdAt: '2026-03-02 09:30', updatedAt: '2026-03-21 09:00', syncStatus: 'unsynced', syncedAt: null },
  { id: 3, ruleStatus: 'inactive', media: 'KAKAO', itemType: 'adgroup', campaign: '봄 시즌 디스플레이', adgroup: '관심사_패션', ad: '-', ruleType: 'bid', toggleAction: null, changeType: 'decrease_pct', changeVal: 10, days: ['sat', 'sun'], timeFrom: '00', timeTo: '23', currentBid: 300, currentBudget: null, createdAt: '2026-03-05 11:00', updatedAt: '2026-03-22 16:45', syncStatus: 'error', syncedAt: '2026-03-22 16:50' },
  { id: 4, ruleStatus: 'active', media: 'GOOGLE', itemType: 'adgroup', campaign: 'GDN 리타겟팅', adgroup: '장바구니 이탈', ad: '-', ruleType: 'bid', toggleAction: null, changeType: 'increase_amount', changeVal: 200, days: ['mon', 'tue', 'wed', 'thu', 'fri'], timeFrom: '07', timeTo: '22', currentBid: 800, currentBudget: null, createdAt: '2026-03-06 08:00', updatedAt: '2026-03-23 08:30', syncStatus: 'synced', syncedAt: '2026-03-23 08:35' },
  { id: 5, ruleStatus: 'active', media: 'GOOGLE', itemType: 'campaign', campaign: 'GDN 리타겟팅', adgroup: '-', ad: '-', ruleType: 'budget', toggleAction: null, changeType: 'fixed', changeVal: 200000, days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], timeFrom: '00', timeTo: '23', currentBid: null, currentBudget: 200000, createdAt: '2026-03-07 10:15', updatedAt: '2026-03-24 10:00', syncStatus: 'synced', syncedAt: '2026-03-24 10:05' },
  { id: 6, ruleStatus: 'inactive', media: 'META', itemType: 'ad', campaign: 'Meta 신규고객 캠페인', adgroup: '유사타겟 20대', ad: 'Meta 동영상 광고 15s', ruleType: 'toggle', toggleAction: 'off', changeType: null, changeVal: null, days: ['sat', 'sun'], timeFrom: '22', timeTo: '08', currentBid: null, currentBudget: null, createdAt: '2026-03-08 09:00', updatedAt: '2026-03-25 18:00', syncStatus: 'unsynced', syncedAt: null },
  { id: 7, ruleStatus: 'active', media: 'NAVER', itemType: 'adgroup', campaign: '브랜드 검색광고 2026', adgroup: '브랜드 키워드', ad: '-', ruleType: 'bid', toggleAction: null, changeType: 'increase_pct', changeVal: 5, days: ['mon', 'tue', 'wed', 'thu', 'fri'], timeFrom: '09', timeTo: '21', currentBid: 500, currentBudget: null, createdAt: '2026-03-10 14:00', updatedAt: '2026-03-25 14:00', syncStatus: 'synced', syncedAt: '2026-03-25 14:05' },
  { id: 8, ruleStatus: 'active', media: 'KAKAO', itemType: 'ad', campaign: '봄 시즌 디스플레이', adgroup: '관심사_패션', ad: '봄 신상 배너 300x250', ruleType: 'budget', toggleAction: null, changeType: 'decrease_amount', changeVal: 5000, days: ['tue', 'thu'], timeFrom: '10', timeTo: '18', currentBid: null, currentBudget: 15000, createdAt: '2026-03-12 11:30', updatedAt: '2026-03-26 09:10', syncStatus: 'error', syncedAt: '2026-03-26 09:15' },
  { id: 9, ruleStatus: 'active', media: 'NAVER', itemType: 'adgroup', campaign: '네이버 쇼핑 스폰서드', adgroup: '상의_후드티', ad: '-', ruleType: 'bid', toggleAction: null, changeType: 'increase_amount', changeVal: 100, days: ['mon', 'tue', 'wed', 'thu', 'fri'], timeFrom: '08', timeTo: '22', currentBid: 400, currentBudget: null, createdAt: '2026-03-13 09:00', updatedAt: '2026-03-27 10:15', syncStatus: 'unsynced', syncedAt: null },
  { id: 10, ruleStatus: 'inactive', media: 'NAVER', itemType: 'campaign', campaign: '네이버 쇼핑 스폰서드', adgroup: '-', ad: '-', ruleType: 'toggle', toggleAction: 'off', changeType: null, changeVal: null, days: ['sat', 'sun'], timeFrom: '00', timeTo: '23', currentBid: null, currentBudget: null, createdAt: '2026-03-14 08:30', updatedAt: '2026-03-28 08:00', syncStatus: 'synced', syncedAt: '2026-03-28 08:05' },
  { id: 11, ruleStatus: 'active', media: 'GOOGLE', itemType: 'ad', campaign: '구글 검색 브랜드', adgroup: '브랜드 키워드', ad: '브랜드 텍스트 광고 A', ruleType: 'bid', toggleAction: null, changeType: 'decrease_pct', changeVal: 5, days: ['mon', 'wed', 'fri'], timeFrom: '20', timeTo: '08', currentBid: 1200, currentBudget: null, createdAt: '2026-03-15 10:00', updatedAt: '2026-03-28 22:00', syncStatus: 'synced', syncedAt: '2026-03-28 22:05' },
  { id: 12, ruleStatus: 'active', media: 'META', itemType: 'campaign', campaign: 'Meta 리타겟팅 캠페인', adgroup: '-', ad: '-', ruleType: 'budget', toggleAction: null, changeType: 'increase_pct', changeVal: 20, days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'], timeFrom: '06', timeTo: '23', currentBid: null, currentBudget: 500000, createdAt: '2026-03-16 11:00', updatedAt: '2026-03-29 11:30', syncStatus: 'unsynced', syncedAt: null },
  { id: 13, ruleStatus: 'inactive', media: 'KAKAO', itemType: 'campaign', campaign: '카카오 모먼트 여름 준비', adgroup: '-', ad: '-', ruleType: 'toggle', toggleAction: 'on', changeType: null, changeVal: null, days: ['sat', 'sun'], timeFrom: '09', timeTo: '21', currentBid: null, currentBudget: null, createdAt: '2026-03-17 14:00', updatedAt: '2026-03-30 14:00', syncStatus: 'error', syncedAt: '2026-03-30 14:05' },
  { id: 14, ruleStatus: 'active', media: 'GOOGLE', itemType: 'adgroup', campaign: '구글 검색 브랜드', adgroup: '경쟁사 비교 키워드', ad: '-', ruleType: 'bid', toggleAction: null, changeType: 'fixed', changeVal: 1500, days: ['mon', 'tue', 'wed', 'thu', 'fri'], timeFrom: '09', timeTo: '18', currentBid: 1000, currentBudget: null, createdAt: '2026-03-18 09:30', updatedAt: '2026-04-01 09:00', syncStatus: 'synced', syncedAt: '2026-04-01 09:05' },
  { id: 15, ruleStatus: 'active', media: 'META', itemType: 'adgroup', campaign: 'Meta 리타겟팅 캠페인', adgroup: '구매 이탈 30일', ad: '-', ruleType: 'bid', toggleAction: null, changeType: 'increase_amount', changeVal: 300, days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], timeFrom: '00', timeTo: '23', currentBid: 700, currentBudget: null, createdAt: '2026-03-19 10:00', updatedAt: '2026-04-02 10:00', syncStatus: 'unsynced', syncedAt: null },
  { id: 16, ruleStatus: 'inactive', media: 'NAVER', itemType: 'ad', campaign: '브랜드 검색광고 2026', adgroup: '브랜드 키워드', ad: '네이버 텍스트 광고 B', ruleType: 'toggle', toggleAction: 'off', changeType: null, changeVal: null, days: ['sat', 'sun'], timeFrom: '22', timeTo: '06', currentBid: null, currentBudget: null, createdAt: '2026-03-20 15:00', updatedAt: '2026-04-03 22:00', syncStatus: 'synced', syncedAt: '2026-04-03 22:05' },
  { id: 17, ruleStatus: 'active', media: 'KAKAO', itemType: 'adgroup', campaign: '카카오 모먼트 여름 준비', adgroup: '관심사_뷰티', ad: '-', ruleType: 'budget', toggleAction: null, changeType: 'increase_amount', changeVal: 20000, days: ['fri', 'sat'], timeFrom: '18', timeTo: '23', currentBid: null, currentBudget: 80000, createdAt: '2026-03-21 11:00', updatedAt: '2026-04-04 18:30', syncStatus: 'error', syncedAt: '2026-04-04 18:35' },
  { id: 18, ruleStatus: 'active', media: 'GOOGLE', itemType: 'campaign', campaign: '구글 쇼핑 캠페인', adgroup: '-', ad: '-', ruleType: 'budget', toggleAction: null, changeType: 'decrease_pct', changeVal: 10, days: ['mon', 'tue', 'wed', 'thu', 'fri'], timeFrom: '00', timeTo: '23', currentBid: null, currentBudget: 300000, createdAt: '2026-03-22 08:00', updatedAt: '2026-04-05 08:00', syncStatus: 'synced', syncedAt: '2026-04-05 08:05' },
  { id: 19, ruleStatus: 'active', media: 'NAVER', itemType: 'campaign', campaign: '네이버 파워링크 경쟁사', adgroup: '-', ad: '-', ruleType: 'budget', toggleAction: null, changeType: 'increase_pct', changeVal: 15, days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], timeFrom: '07', timeTo: '23', currentBid: null, currentBudget: 150000, createdAt: '2026-03-24 09:00', updatedAt: '2026-04-06 09:00', syncStatus: 'unsynced', syncedAt: null },
  { id: 20, ruleStatus: 'inactive', media: 'META', itemType: 'ad', campaign: 'Meta 신규고객 캠페인', adgroup: '유사타겟 30대', ad: 'Meta 이미지 광고 정사각', ruleType: 'bid', toggleAction: null, changeType: 'decrease_amount', changeVal: 100, days: ['mon', 'wed', 'fri'], timeFrom: '09', timeTo: '18', currentBid: 900, currentBudget: null, createdAt: '2026-03-25 10:30', updatedAt: '2026-04-07 10:00', syncStatus: 'synced', syncedAt: '2026-04-07 10:05' },
];

// 동기화 시 오류 시뮬레이션 대상 규칙 id
export const ERROR_SYNC_IDS = new Set<number>([3, 8, 13, 17]);

// ── 광고 카탈로그 (설정 모달 캐스케이딩) ──
export interface CatalogItem {
  id: string;
  name: string;
}

export interface MediaCatalog {
  campaigns: CatalogItem[];
  adgroups: Record<string, CatalogItem[]>;
  ads: Record<string, CatalogItem[]>;
}

export const AD_CATALOG: Record<MediaCode, MediaCatalog> = {
  NAVER: {
    campaigns: [
      { id: 'nc1', name: '브랜드 검색광고 2026' },
      { id: 'nc2', name: '네이버 쇼핑 캠페인' },
      { id: 'nc3', name: '파워링크 봄 시즌' },
    ],
    adgroups: {
      nc1: [{ id: 'nag1', name: '브랜드 키워드' }, { id: 'nag2', name: '경쟁사 키워드' }],
      nc2: [{ id: 'nag3', name: '신상품 그룹' }, { id: 'nag4', name: '베스트셀러' }],
      nc3: [{ id: 'nag5', name: '봄 신상 그룹' }],
    },
    ads: {
      nag1: [{ id: 'na1', name: '브랜드 메인 소재' }, { id: 'na2', name: '브랜드 서브 소재' }],
      nag2: [{ id: 'na3', name: '경쟁사 비교 소재' }],
      nag3: [{ id: 'na4', name: '신상품 배너 A' }, { id: 'na5', name: '신상품 배너 B' }],
      nag4: [{ id: 'na6', name: '베스트셀러 소재' }],
      nag5: [{ id: 'na7', name: '봄 시즌 이미지' }],
    },
  },
  KAKAO: {
    campaigns: [
      { id: 'kc1', name: '봄 시즌 디스플레이' },
      { id: 'kc2', name: '카카오 신규 고객' },
    ],
    adgroups: {
      kc1: [{ id: 'kag1', name: '관심사_패션' }, { id: 'kag2', name: '관심사_뷰티' }],
      kc2: [{ id: 'kag3', name: '신규 유사타겟' }],
    },
    ads: {
      kag1: [{ id: 'ka1', name: '봄 신상 배너 300x250' }, { id: 'ka2', name: '봄 신상 배너 640x100' }],
      kag2: [{ id: 'ka3', name: '뷰티 배너 소재' }],
      kag3: [{ id: 'ka4', name: '신규 소재 A' }, { id: 'ka5', name: '신규 소재 B' }],
    },
  },
  GOOGLE: {
    campaigns: [
      { id: 'gc1', name: 'GDN 리타겟팅' },
      { id: 'gc2', name: '구글 검색 캠페인' },
    ],
    adgroups: {
      gc1: [{ id: 'gag1', name: '장바구니 이탈' }, { id: 'gag2', name: '상품 페이지 이탈' }],
      gc2: [{ id: 'gag3', name: '브랜드 키워드' }, { id: 'gag4', name: '일반 키워드' }],
    },
    ads: {
      gag1: [{ id: 'ga1', name: '장바구니 배너 A' }, { id: 'ga2', name: '장바구니 배너 B' }],
      gag2: [{ id: 'ga3', name: '상품 리타겟팅 소재' }],
      gag3: [{ id: 'ga4', name: '브랜드 검색 소재' }],
      gag4: [{ id: 'ga5', name: '일반 검색 소재 1' }, { id: 'ga6', name: '일반 검색 소재 2' }],
    },
  },
  META: {
    campaigns: [
      { id: 'mc1', name: 'Meta 신규고객 캠페인' },
      { id: 'mc2', name: 'Meta 리타겟팅' },
    ],
    adgroups: {
      mc1: [{ id: 'mag1', name: '유사타겟 20대' }, { id: 'mag2', name: '유사타겟 30대' }],
      mc2: [{ id: 'mag3', name: '웹사이트 방문자' }],
    },
    ads: {
      mag1: [{ id: 'ma1', name: 'Meta 동영상 광고 15s' }, { id: 'ma2', name: 'Meta 이미지 광고' }],
      mag2: [{ id: 'ma3', name: '30대 타겟 소재' }],
      mag3: [{ id: 'ma4', name: '리타겟팅 배너' }],
    },
  },
};

// ── 공유 유틸 ──

// 변경 후 값 계산 (bid/budget 미리보기 공용)
export function calcAfter(before: number, changeType: ChangeType, changeVal: number): number | null {
  if (Number.isNaN(changeVal)) return null;
  switch (changeType) {
    case 'fixed':
      return changeVal;
    case 'increase_amount':
      return before + changeVal;
    case 'decrease_amount':
      return Math.max(0, before - changeVal);
    case 'increase_pct':
      return Math.round(before * (1 + changeVal / 100));
    case 'decrease_pct':
      return Math.max(0, Math.round(before * (1 - changeVal / 100)));
    default:
      return null;
  }
}

// 'YYYY-MM-DD HH:mm' 포맷 현재 시각
export function nowStr(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function formatWon(v: number | null): string {
  return v == null ? '-' : `${v.toLocaleString()}원`;
}

// 신규 행 클라이언트 시퀀스 (1000+)
let _newId = 1000;
export function nextNewId(): number {
  return ++_newId;
}
