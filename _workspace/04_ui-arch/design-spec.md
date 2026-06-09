# Ad Scheduler UI — 컴포넌트 설계 명세서 (React 18 + TypeScript + Vite)

> 대상 독자: UI Engineer
> 목적: 본 명세만으로 React/TypeScript/Vite 기반 두 화면(광고 운영 / 규칙 관리)을 구현할 수 있도록 한다.
> 전제: Phase 1은 더미 데이터(`data/dummyData.ts`) 기반 동작. Phase 2에서 Axios로 실 API 연동(현 단계는 TODO stub).
> 참조 산출물: `_workspace/05_ui-eng/ad-operation.html`, `_workspace/05_ui-eng/rule-management.html` (기존 바닐라 HTML/JS 구현). 본 명세는 이 두 파일의 컴포넌트 구조·더미 데이터·이벤트 로직을 React로 재구성한 것이다.

---

## 0. 백엔드 모델 ↔ UI 매핑 요약

UI의 "규칙 유형" 3종은 백엔드 `AdPlatformAdapter`의 제어 메서드 3종에 1:1 대응한다.

| UI 규칙 유형 (RuleType) | 백엔드 제어 | 요청 모델 | 결과 모델 |
|---|---|---|---|
| `TOGGLE` (광고 켜기/끄기) | `setAdStatus` | `AdStatus` (`ENABLED`/`PAUSED`) | `AdResult` |
| `BID` (입찰가 변경) | `updateBid` | `BidRequest` (`bidAmount:long`, `BidType`) | `AdResult` |
| `BUDGET` (예산 변경) | `updateBudget` | `BudgetRequest` (`amount:long`, `BudgetType`) | `AdResult` |

매체: `NAVER` / `KAKAO` / `GOOGLE` / `META`.
매체별 API 지원 여부(규칙 적용 가능 여부)는 `MEDIA_CAPABILITY` 상수로 관리 — META는 status만 지원, bid/budget 미지원(기존 HTML과 동일).

Phase 2 인프라(`TokenCacheRepository` / `AdScheduleEventPublisher` / `AdStorageService`)는 UI가 직접 호출하지 않는다. UI는 `api/adSchedulerApi.ts`의 REST 엔드포인트만 호출하며, 캐싱/이벤트/스토리지는 백엔드 내부 관심사다.

금액 표기: 백엔드는 통화 최소 단위 정수(`long`). TS에서는 `number`로 표현하되 항상 정수로 다루고 `toLocaleString()`로 천단위 콤마 포맷한다.

---

## 1. Vite 프로젝트 구조

```
ad-scheduler-ui/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx                         # ReactDOM 진입점, BrowserRouter 래핑
    ├── App.tsx                          # Routes 정의
    ├── types/
    │   ├── ad.ts                        # AdStatus, BudgetRequest, BidRequest, AdResult, AdItem, OperationTab
    │   ├── rule.ts                      # Rule, RuleType, SyncStatus, ItemType, ChangeType, ToggleAction, DayCode
    │   └── common.ts                    # MediaCode, MediaMeta, MEDIA_MAP, ApiResponse<T>, Advertiser, Page<T>
    ├── api/
    │   └── adSchedulerApi.ts            # Axios 인스턴스 + TODO stub (Phase 2)
    ├── hooks/
    │   ├── useModal.ts                  # 모달 open/close 상태 훅
    │   └── useAdvertiser.ts             # 선택된 광고주 컨텍스트 훅
    ├── data/
    │   └── dummyData.ts                 # SAMPLE_DATA, RULES, AD_CATALOG, ADVERTISERS, MEDIA_CAPABILITY
    ├── components/
    │   ├── layout/
    │   │   ├── GNB.tsx
    │   │   ├── Sidebar.tsx
    │   │   └── Layout.tsx
    │   ├── common/
    │   │   ├── Modal.tsx
    │   │   ├── MediaBadge.tsx
    │   │   ├── StatusToggle.tsx
    │   │   ├── SyncIcon.tsx
    │   │   └── Pagination.tsx
    │   ├── ad-operation/
    │   │   ├── AdOperationTable.tsx
    │   │   ├── CampaignModal.tsx
    │   │   ├── AdGroupModal.tsx
    │   │   ├── AdModal.tsx
    │   │   └── RuleRegisterModal.tsx
    │   └── rule-management/
    │       ├── RuleFilterBar.tsx
    │       ├── RuleTable.tsx
    │       └── RuleEditModal.tsx
    ├── pages/
    │   ├── AdOperationPage.tsx
    │   └── RuleManagementPage.tsx
    └── styles/
        └── globals.css                  # CSS 변수 + 전역 + 공통 컴포넌트 스타일
```

CSS 전략: 디자인 토큰/전역/레이아웃은 `globals.css`(CSS Variables), 컴포넌트 고유 스타일은 동일 디렉터리의 `*.module.css`(CSS Modules). 본 명세에서는 클래스명을 기존 HTML과 동일하게 유지하여 마이그레이션 비용을 줄인다(예: `.media-badge.naver`, `.toggle-label`, `.sync-icon`, `.pagination-btn` 등).

### 1-1. 라우팅 (App.tsx)

```tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AdOperationPage from './pages/AdOperationPage';
import RuleManagementPage from './pages/RuleManagementPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/ad-operation" element={<AdOperationPage />} />
        <Route path="/rule-management" element={<RuleManagementPage />} />
        <Route path="*" element={<Navigate to="/ad-operation" replace />} />
      </Route>
    </Routes>
  );
}
```

`main.tsx`는 `<BrowserRouter><App/></BrowserRouter>`를 `import './styles/globals.css'` 후 렌더한다.

### 1-2. 설정 파일 요점

- `package.json` deps: `react`, `react-dom`, `react-router-dom@^6`, `axios`. devDeps: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`.
- Font Awesome 6.5.1: `index.html` `<head>`에 CDN `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">`.
- `index.html` `lang="ko"`, `<meta charset="UTF-8">`, viewport 포함, `<div id="root">`.
- `tsconfig.json`: `strict: true`, `jsx: "react-jsx"`, `moduleResolution: "bundler"`, `target: "ES2020"`.

---

## 2. TypeScript 타입 정의

### 2-1. `src/types/common.ts`

```ts
// 매체 코드 (백엔드 enum과 동일 표기, 대문자)
export type MediaCode = 'NAVER' | 'KAKAO' | 'GOOGLE' | 'META';

// 매체 메타 정보 (배지 색/아이콘/라벨)
export interface MediaMeta {
  code: MediaCode;
  label: string;          // '네이버' 등 한글 표시명
  badgeClass: string;     // 'naver' | 'kakao' | 'google' | 'meta' (CSS 클래스 suffix)
  iconClass: string;      // Font Awesome 클래스
}

// 매체 단일 소스. 모든 화면이 이 맵을 공유한다.
export const MEDIA_MAP: Record<MediaCode, MediaMeta> = {
  NAVER:  { code: 'NAVER',  label: '네이버', badgeClass: 'naver',  iconClass: 'fas fa-n' },
  KAKAO:  { code: 'KAKAO',  label: '카카오', badgeClass: 'kakao',  iconClass: 'fas fa-k' },
  GOOGLE: { code: 'GOOGLE', label: '구글',   badgeClass: 'google', iconClass: 'fab fa-google' },
  META:   { code: 'META',   label: '메타',   badgeClass: 'meta',   iconClass: 'fab fa-meta' },
};

export const MEDIA_CODES: MediaCode[] = ['NAVER', 'KAKAO', 'GOOGLE', 'META'];

// 광고주
export interface Advertiser {
  id: number;
  name: string;
}

// 매체별 규칙 적용 가능 여부
export interface MediaCapability {
  status: boolean;  // 광고 ON/OFF 지원
  bid: boolean;     // 입찰가 변경 지원
  budget: boolean;  // 예산 변경 지원
}

// API 공통 응답 래퍼 (Phase 2)
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string | null;
}

// 페이지네이션 응답 (Phase 2)
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;       // 0-based
  size: number;
}
```

### 2-2. `src/types/ad.ts`

```ts
import type { MediaCode } from './common';

// 백엔드 AdStatus enum 대응
export type AdStatus = 'ENABLED' | 'PAUSED';

// 백엔드 BidRequest 대응
export type BidType = 'CPC' | 'CPM' | 'CPA';
export interface BidRequest {
  bidAmount: number;   // long (정수, 통화 최소 단위)
  bidType: BidType;
}

// 백엔드 BudgetRequest 대응
export type BudgetType = 'DAILY' | 'TOTAL';
export interface BudgetRequest {
  amount: number;      // long (정수, 통화 최소 단위)
  budgetType: BudgetType;
}

// 백엔드 AdResult 대응
export interface AdResult {
  success: boolean;
  message: string;
  timestamp: string;   // ISO LocalDateTime 문자열
}

// 광고 운영 화면 탭
export type OperationTab = 'campaign' | 'adgroup' | 'ad';

// 운영 테이블 행 (3개 탭 공통 구조, 탭에 따라 일부 필드만 사용)
export interface AdItem {
  id: number;
  syncAt: string;            // 'YYYY-MM-DD HH:mm'
  status: AdStatus;          // 규칙 on/off 토글 상태
  media: MediaCode;
  campaignName: string;
  adGroupName?: string;      // adgroup/ad 탭에서만
  adName?: string;           // ad 탭에서만
  ruleCount: number;
  bidName: string;           // '-' 가능
  bidPrice: number | null;   // 미설정 시 null
  budget: number | null;     // 미설정 시 null
}
```

> 매핑 메모: 기존 HTML 더미는 `status`에 `'active' | 'paused' | 'stopped' | 'inactive'` 문자열을 썼으나, 본 명세는 백엔드 `AdStatus`(`ENABLED`/`PAUSED`)로 정규화한다. 토글이 켜짐=`ENABLED`, 꺼짐=`PAUSED`. dummyData 이전 시 변환한다(`active→ENABLED`, 그 외→`PAUSED`).

### 2-3. `src/types/rule.ts`

```ts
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
  | 'fixed'             // 고정값으로 변경
  | 'increase_amount'   // 금액 증가
  | 'decrease_amount'   // 금액 감소
  | 'increase_pct'      // 비율 증가 (%)
  | 'decrease_pct';     // 비율 감소 (%)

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
  adgroup: string;             // 없으면 '-'
  ad: string;                  // 없으면 '-'
  ruleType: RuleType;
  toggleAction: ToggleAction | null;  // ruleType === 'toggle'일 때만
  changeType: ChangeType | null;      // bid/budget일 때만
  changeVal: number | null;           // bid/budget일 때만
  days: DayCode[];
  timeFrom: string;            // '00'~'23'
  timeTo: string;              // '00'~'23'
  currentBid: number | null;   // 미리보기 기준값
  currentBudget: number | null;
  createdAt: string;           // 'YYYY-MM-DD HH:mm'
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
```

### 2-4. 공유 라벨 상수 (`data/dummyData.ts` 내 export 권장)

```ts
export const ITEM_LABEL:  Record<ItemType, string>    = { campaign: '캠페인', adgroup: '광고그룹', ad: '광고' };
export const RULE_LABEL:  Record<RuleType, string>    = { toggle: '광고 켜기/끄기', bid: '입찰가 변경', budget: '예산 변경' };
export const CHANGE_LABEL: Record<ChangeType, string> = { fixed: '고정', increase_amount: '금액+', decrease_amount: '금액-', increase_pct: '비율+', decrease_pct: '비율-' };
export const SYNC_LABEL:  Record<SyncStatus, string>  = { synced: '동기화 완료', unsynced: '미동기화', syncing: '동기화 중', error: '오류' };
export const SYNC_ICON:   Record<SyncStatus, string>  = { synced: 'fa-check-circle', unsynced: 'fa-clock', syncing: 'fa-sync-alt', error: 'fa-exclamation-circle' };
export const DAY_LABEL:   Record<DayCode, string>     = { mon: '월', tue: '화', wed: '수', thu: '목', fri: '금', sat: '토', sun: '일' };
```

---

## 3. 더미 데이터 (`src/data/dummyData.ts`)

기존 HTML의 3개 데이터셋을 그대로 이전한다(상세 레코드는 참조 HTML과 1:1 일치).

- `ADVERTISERS: Advertiser[]` — `[{id:1,name:'(주)광고주A'}, {id:2,...B}, {id:3,...C}]`
- `SAMPLE_DATA: Record<OperationTab, AdItem[]>` — campaign 4건 / adgroup 4건 / ad 5건. `status`는 위 매핑 규칙으로 `ENABLED|PAUSED` 정규화.
- `RULES: Rule[]` — 규칙 20건(id 1~20). 필드는 camelCase로 변환(`rule_status→ruleStatus`, `item_type→itemType`, `toggle_action→toggleAction`, `change_type→changeType`, `change_val→changeVal`, `time_from→timeFrom`, `time_to→timeTo`, `current_bid→currentBid`, `current_budget→currentBudget`, `created_at→createdAt`, `updated_at→updatedAt`, `sync_status→syncStatus`, `synced_at→syncedAt`). 매체 값은 대문자(`naver→NAVER` 등).
- `AD_CATALOG: Record<MediaCode, { campaigns: CatalogItem[]; adgroups: Record<string, CatalogItem[]>; ads: Record<string, CatalogItem[]> }>` — 설정 모달의 캐스케이딩 선택용. 기존 HTML AD_CATALOG 트리 그대로(naver nc1~nc3 / kakao kc1~kc2 / google gc1~gc2 / meta mc1~mc2 및 하위 adgroup/ad).
  ```ts
  export interface CatalogItem { id: string; name: string; }
  ```
- `MEDIA_CAPABILITY: Record<MediaCode, MediaCapability>`:
  ```ts
  NAVER:  { status: true, bid: true,  budget: true  },
  KAKAO:  { status: true, bid: true,  budget: true  },
  GOOGLE: { status: true, bid: true,  budget: true  },
  META:   { status: true, bid: false, budget: false },
  ```

### 3-1. 공유 유틸 (`data/dummyData.ts` 또는 `utils/` 분리 가능)

```ts
// 변경 후 값 계산 (bid/budget 미리보기 공용)
export function calcAfter(before: number, changeType: ChangeType, changeVal: number): number | null {
  if (Number.isNaN(changeVal)) return null;
  switch (changeType) {
    case 'fixed':           return changeVal;
    case 'increase_amount': return before + changeVal;
    case 'decrease_amount': return Math.max(0, before - changeVal);
    case 'increase_pct':    return Math.round(before * (1 + changeVal / 100));
    case 'decrease_pct':    return Math.max(0, Math.round(before * (1 - changeVal / 100)));
    default:                return null;
  }
}

export function nowStr(): string { /* 'YYYY-MM-DD HH:mm' 포맷 */ }
export function formatWon(v: number | null): string { return v == null ? '-' : `${v.toLocaleString()}원`; }
```

---

## 4. 컴포넌트 트리 + Props 인터페이스 + 이벤트

### 4-1. 레이아웃 공통

#### `Layout.tsx`
- 역할: GNB + Sidebar + `<Outlet/>`(react-router) 골격. 사이드바 collapsed 상태를 보유.
- 구조:
  ```
  <div>
    <GNB />
    <div className="container">
      <Sidebar collapsed={collapsed} onToggle={...} />
      <main className={`content ${collapsed ? 'expanded' : ''}`}><Outlet /></main>
    </div>
  </div>
  ```
- State: `collapsed: boolean` (1280px 이하 자동 collapsed — 5-2 참조).

#### `GNB.tsx`
- Props:
  ```ts
  interface GNBProps {
    advertisers: Advertiser[];
    selectedAdvertiserId: number | null;
    onChangeAdvertiser: (id: number | null) => void;
    userName: string;
    onLogout: () => void;
  }
  ```
- 구조: `.gnb > .gnb-inner`(로고 `Admin System`, 광고주 `<select>`, user-area). 높이 `--gnb-height`, `position: fixed`.
- 이벤트: 광고주 select `onChange` → `onChangeAdvertiser(Number(value) || null)`; 로그아웃 버튼 → `onLogout()`.
- 광고주 상태는 `useAdvertiser` 훅(아래)으로 끌어올려 두 페이지가 공유.

#### `Sidebar.tsx`
- Props: `{ collapsed: boolean; onToggle: () => void; }`
- 구조: `.sidebar > .sidebar-toggle + nav.side-nav`. 메뉴 카테고리는 기존 HTML과 동일(사용자 설정 / 부정클릭 / 검색광고 / 리포트 / 광고 운영 시스템 / 단독 메뉴). "광고 운영 시스템" 카테고리 하위에 "광고 운영"(→`/ad-operation`)·"규칙 관리"(→`/rule-management`) `<NavLink>`. 활성 라우트는 NavLink `isActive`로 `active` 클래스.
- State(로컬): 각 카테고리의 `open` 토글(아코디언). `category-title` 클릭 시 해당 카테고리 open 토글.
- 이벤트: `.sidebar-toggle` 클릭 → `onToggle()`.

### 4-2. 공통 컴포넌트 (`components/common/`)

#### `Modal.tsx` — 모든 모달 공통 셸
```ts
interface ModalProps {
  open: boolean;
  title: React.ReactNode;
  onClose: () => void;
  footer?: React.ReactNode;          // 버튼 영역
  width?: number;                    // 기본 540, mgmt-modal=700, rule-large=600
  headerExtra?: React.ReactNode;     // 스텝 인디케이터 등 타이틀 우측 삽입
  children: React.ReactNode;         // modal-body 내용
}
```
- 구조: `.modal-dim`(open 시 `active`) + `.modal`(open 시 `active`). header(title + headerExtra + `.modal-close`), `.modal-body`(children), `.modal-footer`(footer).
- 이벤트: dim 클릭·`.modal-close` 클릭 → `onClose()`. `open=false`면 `null` 반환(혹은 클래스 토글). ESC 키 닫기 권장(선택).

#### `MediaBadge.tsx`
```ts
interface MediaBadgeProps { media: MediaCode; }
```
- 렌더: `<span className={`media-badge ${MEDIA_MAP[media].badgeClass}`}>{MEDIA_MAP[media].label}</span>`

#### `StatusToggle.tsx` — 켜기/끄기 슬라이드 토글
```ts
interface StatusToggleProps {
  id: string | number;
  checked: boolean;           // true=ENABLED
  onChange: (checked: boolean) => void;
  stopRowClick?: boolean;     // 규칙 테이블 행 클릭과 분리 시 true
}
```
- 구조: `.toggle-wrap > input.toggle-input#toggle_{id} + label.toggle-label`. checked 제어 컴포넌트.
- 이벤트: input `onChange` → `onChange(e.target.checked)`. `stopRowClick`이면 label `onClick`에서 `stopPropagation`.

#### `SyncIcon.tsx` — 원형 동기화 버튼
```ts
interface SyncIconProps {
  syncing?: boolean;          // true면 spin 애니메이션 + disabled
  onClick: () => void;
  title?: string;             // 기본 '동기화'
}
```
- 렌더: `<button className={`sync-icon ${syncing ? 'syncing' : ''}`} disabled={syncing} onClick={onClick}><i className="fas fa-sync-alt"/></button>`

#### `Pagination.tsx`
```ts
interface PaginationProps {
  page: number;               // 1-based 현재 페이지
  totalPages: number;
  onChange: (page: number) => void;
}
```
- 구조: `.pagination > 이전 버튼 + 페이지 번호 버튼들 + 다음 버튼`. 현재 페이지 `active`, 양 끝에서 prev/next `disabled`.
- 이벤트: 각 버튼 클릭 → `onChange(targetPage)`.

### 4-3. 훅 (`hooks/`)

#### `useModal.ts`
```ts
export function useModal(initial = false) {
  const [open, setOpen] = useState(initial);
  return { open, openModal: () => setOpen(true), closeModal: () => setOpen(false) };
}
```

#### `useAdvertiser.ts`
```ts
// 선택된 광고주를 두 페이지/GNB가 공유. Phase 1은 단순 useState 기반(또는 Context).
export function useAdvertiser() {
  const [advertisers] = useState<Advertiser[]>(ADVERTISERS);
  const [selectedId, setSelectedId] = useState<number | null>(ADVERTISERS[0]?.id ?? null); // 기본 첫 광고주 자동선택
  return { advertisers, selectedId, setSelectedId };
}
```
> 기존 HTML 동작과 동일: 광고 운영 화면은 진입 시 첫 광고주 자동 선택 후 데이터 로드. 미선택이면 `noAdvertiserNotice` empty-state 표시.

---

## 5. 화면 1 — 광고 운영 (`AdOperationPage.tsx`)

### 5-1. 컴포넌트 트리
```
AdOperationPage
├── (page-header: 제목 + 액션버튼들[전체 동기화 / 캠페인 설정 / 광고그룹 설정 / 광고 설정])
├── noAdvertiserNotice (광고주 미선택 시 empty-state)
├── tab-nav (캠페인 / 광고그룹 / 광고)
├── AdOperationTable        # 현재 탭 데이터 렌더
├── Pagination
├── CampaignModal           # 캠페인 설정 (매체→캠페인 다중선택)
├── AdGroupModal            # 광고그룹 설정 (매체→캠페인→광고그룹)
├── AdModal                 # 광고 설정 (매체→캠페인→광고그룹→광고)
└── RuleRegisterModal       # 규칙등록 (Step1 적용가능 확인 → Step2 규칙설정)
```

### 5-2. 페이지 상태 (AdOperationPage)
```ts
const [currentTab, setCurrentTab] = useState<OperationTab>('campaign');
const [data, setData] = useState<Record<OperationTab, AdItem[]>>(SAMPLE_DATA);  // 가변 복사본
const [loading, setLoading] = useState(false);
const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
const [page, setPage] = useState(1);
const [syncingIds, setSyncingIds] = useState<Set<number>>(new Set());
const { selectedId: advertiserId } = useAdvertiser();
const campaignModal = useModal(); const adGroupModal = useModal();
const adModal = useModal();        const ruleModal = useModal();
```

### 5-3. `AdOperationTable.tsx`
```ts
interface AdOperationTableProps {
  tab: OperationTab;
  rows: AdItem[];
  loading: boolean;
  selectedIds: Set<number>;
  syncingIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onToggleSelectAll: (checked: boolean) => void;
  onToggleStatus: (id: number, checked: boolean) => void;  // 규칙 on/off
  onSyncRow: (id: number) => void;
  highlightIds?: number[];   // 신규 추가 행 하이라이트(연한 녹색→fade)
}
```
- 컬럼(탭별 가변): 체크박스 / 동기화(SyncIcon) / 규칙 on/off(StatusToggle) / 매체(MediaBadge) / [캠페인] / [광고그룹(adgroup·ad)] / [광고(ad)] / 규칙(ruleCount) / 입찰명 / 입찰가(`formatWon`) / 예산(`formatWon`).
- 헤더 체크박스 = 전체 선택(`onToggleSelectAll`). 데이터 없으면 `.empty-state`, 로딩이면 `.loading-state`.
- 입찰가/예산이 `null`이면 `.bid-amount.not-set`로 `-` 표기.

### 5-4. 설정 모달 (CampaignModal / AdGroupModal / AdModal)

세 모달 공통 패턴: 매체 카드 선택(`media-card-group`) → 단계별 캐스케이딩 다중선택 리스트(`item-select-list`) + 검색(`list-search-input`) + 전체선택/해제 + 선택 태그(`selected-tags`). 확인 시 신규 행 생성 후 해당 탭에 추가 + 하이라이트.

공통 Props:
```ts
interface SettingModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (rows: AdItem[]) => void;   // 생성된 신규 행을 부모에 전달
}
```
- 데이터 소스: `AD_CATALOG[media]`.
- `CampaignModal`: 단계 = 매체 → 캠페인(multi). 확인 시 선택 캠페인 수만큼 `AdItem`(campaign 탭) 생성.
- `AdGroupModal`: 단계 = 매체 → 캠페인(multi) → 광고그룹(multi, 선택 캠페인들의 adgroup 병합, `_campaignName` 보존). 확인 시 adgroup 탭 행 생성.
- `AdModal`: 단계 = 매체 → 캠페인 → 광고그룹 → 광고(multi, `_campaignName`/`_adgroupName` 보존). 확인 시 ad 탭 행 생성.

각 모달 내부 상태 예시(AdModal):
```ts
const [media, setMedia] = useState<MediaCode | null>(null);
const [selCampaigns, setSelCampaigns] = useState<CatalogItem[]>([]);
const [selAdGroups, setSelAdGroups]   = useState<Array<CatalogItem & { campaignName: string }>>([]);
const [selAds, setSelAds]             = useState<Array<CatalogItem & { campaignName: string; adGroupName: string }>>([]);
```
- 단계 가시성: 상위 선택이 없으면 하위 단계 숨김(`cascade-step.visible` 토글). 상위 선택 변경 시 하위 선택 초기화.
- 신규 행: `id`는 클라이언트 시퀀스(1000+), `syncAt=nowStr()`, `status='ENABLED'`, `ruleCount=0`, `bidName='-'`, `bidPrice=null`, `budget=null`.
- 검증: 매체 + 최종 단계 1개 이상 미선택 시 alert 후 중단.
- 이벤트 요약: 매체 카드 클릭→다음 단계 노출, 리스트 항목 체크 변경→태그/카운트 갱신, 전체선택/해제, 태그 × 클릭→해제, 검색 input→리스트 필터, 확인→`onConfirm(newRows)` 후 close.

### 5-5. `RuleRegisterModal.tsx`
```ts
interface RuleRegisterModalProps {
  open: boolean;
  onClose: () => void;
  selectedItems: AdItem[];           // 선택된 운영 행들
  tab: OperationTab;
  onSave: (payload: RuleRegisterPayload) => void;
}
```
- 2-스텝 마법사 (`headerExtra`에 step-indicator: dot 1·2):
  - **Step 1 — 적용 가능 확인**: 선택 행마다 `MEDIA_CAPABILITY[media]` 기준 상태변경/입찰가/예산 지원을 O(`cap-o`)/X(`cap-x`)로 표 렌더. 안내 문구(`step-notice`). 하단 "다음".
  - **Step 2 — 규칙 상세**: 규칙 유형 select(toggle/bid/budget).
    - `toggle`: 동작 radio(켜기/끄기).
    - `bid`: 변경 방식 select(ChangeType 5종) + 변경값 number + 변경 전/후 미리보기 표(선택 행들의 `bidPrice` 기준 `calcAfter`).
    - `budget`: 동일 패턴, `budget` 기준.
    - 공통 시간 설정 fieldset: 요일 체크(월~일) + 평일/매일 단축버튼 + 시간대 from/to(00~23 select) + 종일 체크(체크 시 from/to disable, 00~23 강제).
  - 하단 버튼: 취소 / 이전(step2) / 다음(step1) / 저장(step2).
- State:
  ```ts
  const [step, setStep] = useState<1 | 2>(1);
  const [ruleType, setRuleType] = useState<RuleType | ''>('');
  const [toggleAction, setToggleAction] = useState<ToggleAction>('on');
  const [bidChangeType, setBidChangeType] = useState<ChangeType>('fixed');
  const [bidChangeValue, setBidChangeValue] = useState('');
  const [budgetChangeType, setBudgetChangeType] = useState<ChangeType>('fixed');
  const [budgetChangeValue, setBudgetChangeValue] = useState('');
  const [days, setDays] = useState<DayCode[]>([]);
  const [timeFrom, setTimeFrom] = useState('00');
  const [timeTo, setTimeTo] = useState('23');
  const [allDay, setAllDay] = useState(false);
  ```
- 저장 검증: `ruleType` 미선택 시 alert. 저장 시 `onSave(payload)` 후 close + 상태 리셋.

### 5-6. 광고 운영 화면 이벤트 목록
| 트리거 | 핸들러 동작 | (Phase 2) API |
|---|---|---|
| 광고주 변경 | 선택 시 데이터 로드, 미선택 시 notice 표시 | `GET /ad-operation/{tab}?advertiserId=` |
| 탭 클릭 | `setCurrentTab`, 선택 초기화, 데이터 로드 | 동일 |
| 행 동기화 클릭 | 해당 id `syncing` 추가 → 1.2s 후 제거 | `POST /ad-operation/sync` |
| 전체 동기화 | 현재 탭 전 행 syncing → 복원 | `POST /ad-operation/sync-all` |
| 규칙 on/off 토글 | 행 `status` `ENABLED↔PAUSED` | `PATCH /{tab}s/{id}` `{status}` |
| 행 체크 / 전체 체크 | `selectedIds` 갱신 → 규칙등록·삭제 버튼 활성화 | - |
| 규칙등록 클릭 | 선택 있음 검증 후 `RuleRegisterModal` open | - |
| 선택 삭제 | confirm 후 `data[tab]`에서 제거 | `DELETE /{tab}s` `[ids]` |
| 설정 모달 확인 | 신규 행 추가 + 해당 탭 전환 + 하이라이트 | `POST /campaigns|/adgroups|/ads` |
| 규칙 저장 | payload 구성 후 저장 | `POST /rules` |

---

## 6. 화면 2 — 규칙 관리 (`RuleManagementPage.tsx`)

### 6-1. 컴포넌트 트리
```
RuleManagementPage
├── (page-header)
├── RuleFilterBar          # 7개 필터 + 조회 버튼
├── (action-bar: 총 N개 / 선택 동기화 / 선택 삭제)
├── RuleTable              # 규칙 행 목록 (행 클릭→수정 모달)
├── Pagination
└── RuleEditModal          # 규칙 수정
```

### 6-2. 페이지 상태
```ts
const [rules, setRules] = useState<Rule[]>(RULES);          // 원본 가변 복사본
const [filter, setFilter] = useState<RuleFilter>(initialFilter);
const [filtered, setFiltered] = useState<Rule[]>(RULES);    // 조회 적용 결과
const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
const [editingId, setEditingId] = useState<number | null>(null);
const [page, setPage] = useState(1);
const editModal = useModal();
```

### 6-3. `RuleFilterBar.tsx`
```ts
interface RuleFilterBarProps {
  value: RuleFilter;
  onChange: (next: RuleFilter) => void;
  onSearch: () => void;
}
```
- 필드: 매체 select / 항목 select / 규칙유형 select / 규칙상태 select / 캠페인명 input / 광고그룹명 input / 광고명 input + 조회 버튼(`.filter-bar`, `.filter-item`).
- 이벤트: 각 필드 변경 → `onChange`로 부분 갱신; 조회 버튼 → `onSearch()`(부모가 `filtered` 계산, 기존 `applyFilter` 로직: 빈 값 무시, 텍스트는 `includes` 소문자 비교).

### 6-4. `RuleTable.tsx`
```ts
interface RuleTableProps {
  rows: Rule[];
  selectedIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onToggleSelectAll: (checked: boolean) => void;
  onToggleStatus: (id: number, active: boolean) => void;  // 규칙 활성 토글
  onSyncRow: (id: number) => void;
  onRowClick: (id: number) => void;                       // 수정 모달 오픈
}
```
- 컬럼: 체크박스 / 규칙상태(StatusToggle, `stopRowClick`) / 매체 / 항목(`item-badge`) / 캠페인명 / 광고그룹명 / 광고명 / 입찰 규칙(`rule-tag` + 시간 라벨) / 업데이트 시간 / 동기화 상태(`sync-badge` + syncedAt) / 액션(SyncIcon).
- 행 클릭 → `onRowClick(id)`. 체크박스·토글·동기화 버튼 클릭은 `stopPropagation`(행 클릭과 분리).
- 입찰 규칙 셀: toggle은 `켜기`/`끄기` 태그, bid/budget은 `RULE_LABEL · CHANGE_LABEL changeVal {원|%}`. 시간 라벨 = 요일(`·` 결합) + `{from}:00~{to}:00`.
- 동기화 상태 셀: `SYNC_LABEL`/`SYNC_ICON`. `syncing`이면 아이콘 spin. 아래 `sync-time`에 `syncedAt ?? '-'`.
- 데이터 없으면 `.empty-state`.

### 6-5. `RuleEditModal.tsx`
```ts
interface RuleEditModalProps {
  open: boolean;
  rule: Rule | null;            // editingId로 찾은 대상
  onClose: () => void;
  onSave: (updated: Rule) => void;
}
```
- 상단 `rule-info-box`(매체/항목/캠페인/광고그룹/광고/생성일시 — 읽기 전용).
- 규칙 유형 라벨(읽기 전용, 변경 불가). 유형에 따라 toggle/bid/budget 블록 하나만 표시:
  - toggle: 동작 radio(rule.toggleAction 초기값).
  - bid: 변경 방식 select + 변경값 + 미리보기(`currentBid` 기준 `calcAfter`).
  - budget: 동일(`currentBudget` 기준).
- 시간 설정 fieldset(요일 체크 + 평일/매일 + from/to + 종일) — rule 값으로 초기화.
- 저장: 유형별 필드 + `days`/`timeFrom`/`timeTo` 반영, `updatedAt=nowStr()`, `syncStatus='unsynced'`(수정 후 미동기화 전환). `onSave(updated)`.
- 미리보기 입력 변경 시 실시간 갱신(`calcAfter`). 변경 전/후 색상: 증가 `up`(녹색)/감소 `down`(적색).

### 6-6. 규칙 관리 화면 이벤트 목록
| 트리거 | 핸들러 동작 | (Phase 2) API |
|---|---|---|
| 조회 버튼 | `filter`로 `rules` 필터 → `filtered` | `GET /rules?{filter}` |
| 행 클릭 | `editingId` 설정 + 수정 모달 open | `GET /rules/{id}` (필요시) |
| 규칙상태 토글 | `ruleStatus active↔inactive` | `PATCH /rules/{id}` `{ruleStatus}` |
| 행 동기화 / 선택 동기화 | 대상 `syncing` → 1.5s 후 `synced`/`error` (id 3·8·13·17은 error 시뮬레이션), 성공 시 `syncedAt=nowStr()` | `POST /rules/sync` `[ids]` |
| 체크 / 전체 체크 | `selectedIds` 갱신 → 동기화·삭제 버튼 활성화 | - |
| 선택 삭제 | confirm 후 `rules`·`filtered`에서 제거 | `DELETE /rules` `[ids]` |
| 수정 저장 | 규칙 갱신 + 업데이트시간 플래시 + `unsynced` 전환 | `PUT /rules/{id}` |

---

## 7. API 클라이언트 명세 (`src/api/adSchedulerApi.ts`) — TODO stub

Phase 1은 더미 데이터로 동작하므로 아래 함수는 시그니처만 확정하고 본문은 TODO. Phase 2에서 Axios 구현으로 교체한다.

```ts
import axios from 'axios';
import type { ApiResponse, Page } from '../types/common';
import type { AdItem, OperationTab, AdResult } from '../types/ad';
import type { Rule, RuleFilter, RuleRegisterPayload } from '../types/rule';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const adSchedulerApi = {
  // ── 광고 운영 ──
  // GET /ad-operation/{tab}?advertiserId=
  fetchAdItems(tab: OperationTab, advertiserId: number): Promise<Page<AdItem>> {
    // TODO(Phase2): return client.get(`/ad-operation/${tab}`, { params:{ advertiserId } }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // POST /ad-operation/sync  { id, tab }
  syncItem(tab: OperationTab, id: number): Promise<AdResult> { throw new Error('Not implemented (Phase 2)'); },
  // POST /ad-operation/sync-all  { advertiserId, tab }
  syncAll(tab: OperationTab, advertiserId: number): Promise<AdResult> { throw new Error('Not implemented (Phase 2)'); },
  // PATCH /{tab}s/{id}  { status }  → setAdStatus
  updateStatus(tab: OperationTab, id: number, status: AdItem['status']): Promise<AdResult> { throw new Error('Not implemented (Phase 2)'); },
  // POST /campaigns | /adgroups | /ads
  createItems(tab: OperationTab, rows: Partial<AdItem>[]): Promise<ApiResponse<AdItem[]>> { throw new Error('Not implemented (Phase 2)'); },
  // DELETE /{tab}s  [ids]
  deleteItems(tab: OperationTab, ids: number[]): Promise<ApiResponse<void>> { throw new Error('Not implemented (Phase 2)'); },

  // ── 규칙 ──
  // GET /rules?{filter}
  fetchRules(filter: RuleFilter, page: number): Promise<Page<Rule>> { throw new Error('Not implemented (Phase 2)'); },
  // POST /rules  (RuleRegisterPayload) → setAdStatus | updateBid | updateBudget 로 분기
  createRule(payload: RuleRegisterPayload): Promise<ApiResponse<Rule>> { throw new Error('Not implemented (Phase 2)'); },
  // PUT /rules/{id}
  updateRule(id: number, rule: Rule): Promise<ApiResponse<Rule>> { throw new Error('Not implemented (Phase 2)'); },
  // PATCH /rules/{id}  { ruleStatus }
  toggleRule(id: number, ruleStatus: Rule['ruleStatus']): Promise<AdResult> { throw new Error('Not implemented (Phase 2)'); },
  // POST /rules/sync  [ids]
  syncRules(ids: number[]): Promise<ApiResponse<Rule[]>> { throw new Error('Not implemented (Phase 2)'); },
  // DELETE /rules  [ids]
  deleteRules(ids: number[]): Promise<ApiResponse<void>> { throw new Error('Not implemented (Phase 2)'); },
};
```

> Phase 1 구현 지침: 페이지/모달은 위 함수 대신 `data/dummyData.ts`의 복사본을 직접 조작하고, 동기화/저장은 `setTimeout`으로 비동기 시뮬레이션(운영 1.2s, 규칙 1.5s)한다. 실제 API 호출 지점에는 `// TODO(Phase2): adSchedulerApi.xxx(...)` 주석을 남긴다.

---

## 8. 디자인 시스템 & 반응형

### 8-1. CSS 변수 (`styles/globals.css :root`)
```css
:root {
  --primary: #003459;
  --primary-hover: #00A8E8;
  --dark: #00171F;
  --success: #28a745;
  --danger: #dc3545;
  --warning: #ffc107;
  --info: #17a2b8;
  --gnb-height: 60px;
  --sidebar-width: 250px;

  /* 보조 토큰 (기존 HTML 유래) */
  --border: #e0e0e0;
  --border-light: #f0f0f0;
  --bg-muted: #f8f9fa;
  --text-muted: #6c757d;
  --text-disabled: #adb5bd;
  --row-hover: #f0f7ff;
  --radius: 6px;
}
```

### 8-2. 매체별 색상 (배지/카드)
| 매체 | 배지 배경 | 배지 글자 |
|---|---|---|
| NAVER | `#e8f5e9` | `#03c75a` |
| KAKAO | `#fff9c4` | `#f9a825` |
| GOOGLE | `#e3f2fd` | `#1565c0` |
| META | `#e8eaf6` | `#3949ab` |

항목 배지(`item-badge`): campaign `#e3f0ff/#0066cc`, adgroup `#f0e6ff/#7c4dff`, ad `#ffe8e8/#e53935`.
규칙 태그(`rule-tag`): toggle `#e8f5e9/#2e7d32`, bid `#fff3e0/#e65100`, budget `#e3f2fd/#0277bd`.
동기화 배지(`sync-badge`): synced 녹색 / unsynced 주황 / syncing 파랑 / error 적색.

### 8-3. 레이아웃 골격
```
GNB:     position: fixed; top:0; left:0; right:0; height:var(--gnb-height); z-index:1000
Sidebar: position: fixed; top:var(--gnb-height); left:0; bottom:0; width:var(--sidebar-width)
Content: margin-top:var(--gnb-height); margin-left:var(--sidebar-width); padding:24px
Modal:   .modal-dim z-index:1100; .modal z-index:1200; 중앙 정렬 transform; max-height:90vh; overflow-y:auto
```

### 8-4. 반응형 전략 (1920px 기준 설계, 최소 1280px)
```css
/* 기본: 1920px 표준. content는 사이드바 만큼 좌측 여백 */
.content { margin-left: var(--sidebar-width); }

@media (max-width: 1280px) {
  .sidebar { width: 64px; }                 /* collapsed: 아이콘만 */
  .sidebar .side-nav span,
  .sidebar .arrow-icon { display: none; }
  .content { margin-left: 64px; }
}
```
- `Layout`은 `window.matchMedia('(max-width:1280px)')`를 구독하여 1280px 이하에서 `collapsed` 자동 true. 사용자가 토글 버튼으로 수동 제어 가능(`.sidebar.collapsed` + `.content.expanded`).
- 테이블은 `.table-responsive`로 가로 스크롤 허용(좁은 폭에서 컬럼 잘림 방지).
- 모달은 `max-width:96vw`로 좁은 화면 대응.
- 애니메이션: 동기화 스피너 `@keyframes spin`, 신규행/업데이트 하이라이트 `flashGreen`/`flashBlue`(기존 HTML 동일).

---

## 9. 구현 우선순위 (UI Engineer 가이드)

1. `types/*` + `data/dummyData.ts`(라벨·유틸 포함) — 타입과 데이터 먼저 고정.
2. `styles/globals.css`(토큰 + 레이아웃 + 공통 컴포넌트 스타일).
3. `components/layout/*` + `components/common/*` + `hooks/*`.
4. `pages/AdOperationPage` + `components/ad-operation/*`.
5. `pages/RuleManagementPage` + `components/rule-management/*`.
6. `api/adSchedulerApi.ts` TODO stub 배치 + 호출 지점 주석.

각 페이지는 더미 데이터 복사본을 `useState`로 보유하고 직접 변형(immutable update)한다. 모든 비동기 동작은 `setTimeout` 시뮬레이션 + `// TODO(Phase2)` 주석으로 실 API 전환 지점을 명시한다.
