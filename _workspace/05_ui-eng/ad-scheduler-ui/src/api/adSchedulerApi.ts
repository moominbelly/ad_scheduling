import axios from 'axios';
import type { ApiResponse, Page } from '../types/common';
import type { AdItem, AdResult, OperationTab } from '../types/ad';
import type { Rule, RuleFilter, RuleRegisterPayload } from '../types/rule';

// Phase 1: 페이지/모달은 더미 데이터 복사본을 직접 조작한다.
// Phase 2: 아래 stub 본문을 Axios 호출로 교체한다.
// 토큰/Key 등 비밀 값은 소스에 하드코딩하지 않고 import.meta.env.VITE_* 로만 주입한다.
const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// (Phase 2) 인증 토큰 인터셉터 자리. 환경변수 기반으로만 주입.
// client.interceptors.request.use((config) => {
//   const token = import.meta.env.VITE_API_TOKEN;
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export const adSchedulerApi = {
  // ── 광고 운영 ──
  // GET /ad-operation/{tab}?advertiserId=
  fetchAdItems(_tab: OperationTab, _advertiserId: number): Promise<Page<AdItem>> {
    // TODO(Phase2): return client.get(`/ad-operation/${_tab}`, { params: { advertiserId: _advertiserId } }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // POST /ad-operation/sync  { id, tab }
  syncItem(_tab: OperationTab, _id: number): Promise<AdResult> {
    // TODO(Phase2): return client.post('/ad-operation/sync', { id: _id, tab: _tab }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // POST /ad-operation/sync-all  { advertiserId, tab }
  syncAll(_tab: OperationTab, _advertiserId: number): Promise<AdResult> {
    // TODO(Phase2): return client.post('/ad-operation/sync-all', { advertiserId: _advertiserId, tab: _tab }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // PATCH /{tab}s/{id}  { status }  → setAdStatus
  updateStatus(_tab: OperationTab, _id: number, _status: AdItem['status']): Promise<AdResult> {
    // TODO(Phase2): return client.patch(`/${_tab}s/${_id}`, { status: _status }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // POST /campaigns | /adgroups | /ads
  createItems(_tab: OperationTab, _rows: Partial<AdItem>[]): Promise<ApiResponse<AdItem[]>> {
    // TODO(Phase2): return client.post(`/${_tab}s`, _rows).then(r => r.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // DELETE /{tab}s  [ids]
  deleteItems(_tab: OperationTab, _ids: number[]): Promise<ApiResponse<void>> {
    // TODO(Phase2): return client.delete(`/${_tab}s`, { data: _ids }).then(r => r.data);
    throw new Error('Not implemented (Phase 2)');
  },

  // ── 규칙 ──
  // GET /rules?{filter}
  fetchRules(_filter: RuleFilter, _page: number): Promise<Page<Rule>> {
    // TODO(Phase2): return client.get('/rules', { params: { ..._filter, page: _page } }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // POST /rules  (RuleRegisterPayload) → setAdStatus | updateBid | updateBudget 로 분기
  createRule(_payload: RuleRegisterPayload): Promise<ApiResponse<Rule>> {
    // TODO(Phase2): return client.post('/rules', _payload).then(r => r.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // PUT /rules/{id}
  updateRule(_id: number, _rule: Rule): Promise<ApiResponse<Rule>> {
    // TODO(Phase2): return client.put(`/rules/${_id}`, _rule).then(r => r.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // PATCH /rules/{id}  { ruleStatus }
  toggleRule(_id: number, _ruleStatus: Rule['ruleStatus']): Promise<AdResult> {
    // TODO(Phase2): return client.patch(`/rules/${_id}`, { ruleStatus: _ruleStatus }).then(r => r.data.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // POST /rules/sync  [ids]
  syncRules(_ids: number[]): Promise<ApiResponse<Rule[]>> {
    // TODO(Phase2): return client.post('/rules/sync', _ids).then(r => r.data);
    throw new Error('Not implemented (Phase 2)');
  },
  // DELETE /rules  [ids]
  deleteRules(_ids: number[]): Promise<ApiResponse<void>> {
    // TODO(Phase2): return client.delete('/rules', { data: _ids }).then(r => r.data);
    throw new Error('Not implemented (Phase 2)');
  },
};
