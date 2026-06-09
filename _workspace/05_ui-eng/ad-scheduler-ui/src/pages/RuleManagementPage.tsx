import { useMemo, useState } from 'react';
import type { Rule, RuleFilter } from '../types/rule';
import { ERROR_SYNC_IDS, RULES, nowStr } from '../data/dummyData';
import { useModal } from '../hooks/useModal';
import RuleFilterBar from '../components/rule-management/RuleFilterBar';
import RuleTable from '../components/rule-management/RuleTable';
import RuleEditModal from '../components/rule-management/RuleEditModal';
import Pagination from '../components/common/Pagination';

const PAGE_SIZE = 10;

const initialFilter: RuleFilter = {
  media: '',
  itemType: '',
  ruleType: '',
  ruleStatus: '',
  campaign: '',
  adgroup: '',
  ad: '',
};

function applyFilter(rules: Rule[], f: RuleFilter): Rule[] {
  return rules.filter((r) => {
    if (f.media && r.media !== f.media) return false;
    if (f.itemType && r.itemType !== f.itemType) return false;
    if (f.ruleType && r.ruleType !== f.ruleType) return false;
    if (f.ruleStatus && r.ruleStatus !== f.ruleStatus) return false;
    if (f.campaign && !r.campaign.toLowerCase().includes(f.campaign.toLowerCase())) return false;
    if (f.adgroup && !r.adgroup.toLowerCase().includes(f.adgroup.toLowerCase())) return false;
    if (f.ad && !r.ad.toLowerCase().includes(f.ad.toLowerCase())) return false;
    return true;
  });
}

export default function RuleManagementPage() {
  const [rules, setRules] = useState<Rule[]>(() => RULES.map((r) => ({ ...r })));
  const [filter, setFilter] = useState<RuleFilter>(initialFilter);
  const [filtered, setFiltered] = useState<Rule[]>(() => RULES.map((r) => ({ ...r })));
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [editingId, setEditingId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const editModal = useModal();

  // filtered는 항상 rules 최신 상태를 반영 (id 기준 매핑)
  const visibleRules = useMemo(() => {
    const map = new Map(rules.map((r) => [r.id, r]));
    return filtered.map((f) => map.get(f.id)).filter((r): r is Rule => r != null);
  }, [rules, filtered]);

  const totalPages = Math.max(1, Math.ceil(visibleRules.length / PAGE_SIZE));
  const pagedRows = visibleRules.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const editingRule = editingId != null ? rules.find((r) => r.id === editingId) ?? null : null;

  const handleSearch = () => {
    // TODO(Phase2): adSchedulerApi.fetchRules(filter, page)
    setFiltered(applyFilter(rules, filter));
    setPage(1);
    setSelectedIds(new Set());
  };

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };
  const toggleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? new Set(pagedRows.map((r) => r.id)) : new Set());
  };

  const toggleStatus = (id: number, active: boolean) => {
    // TODO(Phase2): adSchedulerApi.toggleRule(id, ruleStatus)
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, ruleStatus: active ? 'active' : 'inactive' } : r)));
  };

  const syncIds = (ids: number[]) => {
    if (ids.length === 0) return;
    // TODO(Phase2): adSchedulerApi.syncRules(ids)
    setRules((prev) => prev.map((r) => (ids.includes(r.id) ? { ...r, syncStatus: 'syncing' } : r)));
    setTimeout(() => {
      setRules((prev) =>
        prev.map((r) => {
          if (!ids.includes(r.id)) return r;
          const isError = ERROR_SYNC_IDS.has(r.id);
          return {
            ...r,
            syncStatus: isError ? 'error' : 'synced',
            syncedAt: isError ? r.syncedAt : nowStr(),
          };
        })
      );
    }, 1500);
  };

  const syncRow = (id: number) => syncIds([id]);
  const syncSelected = () => {
    syncIds([...selectedIds]);
    setSelectedIds(new Set());
  };

  const deleteSelected = () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`선택한 ${selectedIds.size}개 규칙을 삭제하시겠습니까?`)) return;
    // TODO(Phase2): adSchedulerApi.deleteRules([...selectedIds])
    setRules((prev) => prev.filter((r) => !selectedIds.has(r.id)));
    setFiltered((prev) => prev.filter((r) => !selectedIds.has(r.id)));
    setSelectedIds(new Set());
  };

  const handleRowClick = (id: number) => {
    setEditingId(id);
    editModal.openModal();
  };

  const handleSave = (updated: Rule) => {
    setRules((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  return (
    <div>
      <div className="content-header">
        <h2 className="content-title">규칙 관리</h2>
        <div className="breadcrumb">
          <a href="#" onClick={(e) => e.preventDefault()}>홈</a>
          <span>/</span>
          <span>광고 운영 시스템</span>
          <span>/</span>
          <span>규칙 관리</span>
        </div>
      </div>

      <div className="page-header">
        <div>
          <h2>규칙 관리</h2>
          <p className="page-description">등록된 자동 운영 규칙을 조회·수정·동기화합니다</p>
        </div>
      </div>

      <RuleFilterBar value={filter} onChange={setFilter} onSearch={handleSearch} />

      <div className="card">
        <div className="card-body">
          <div className="table-action-bar">
            <div className="count-info">
              총 <strong>{visibleRules.length}</strong>개
            </div>
            <div className="table-actions">
              <button type="button" className="btn btn-sm btn-outline" disabled={selectedIds.size === 0} onClick={syncSelected}>
                <i className="fas fa-sync-alt" /> 선택 동기화
              </button>
              <button type="button" className="btn btn-sm btn-danger" disabled={selectedIds.size === 0} onClick={deleteSelected}>
                <i className="fas fa-trash-alt" /> 선택 삭제
              </button>
            </div>
          </div>

          <RuleTable
            rows={pagedRows}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onToggleSelectAll={toggleSelectAll}
            onToggleStatus={toggleStatus}
            onSyncRow={syncRow}
            onRowClick={handleRowClick}
          />
        </div>
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <RuleEditModal open={editModal.open} rule={editingRule} onClose={editModal.closeModal} onSave={handleSave} />
    </div>
  );
}
