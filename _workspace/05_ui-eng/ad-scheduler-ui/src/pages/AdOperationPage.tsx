import { useEffect, useMemo, useState } from 'react';
import type { AdItem, OperationTab } from '../types/ad';
import type { RuleRegisterPayload } from '../types/rule';
import { SAMPLE_DATA } from '../data/dummyData';
import { useAdvertiser } from '../hooks/useAdvertiser';
import { useModal } from '../hooks/useModal';
import AdOperationTable from '../components/ad-operation/AdOperationTable';
import Pagination from '../components/common/Pagination';
import CampaignModal from '../components/ad-operation/CampaignModal';
import AdGroupModal from '../components/ad-operation/AdGroupModal';
import AdModal from '../components/ad-operation/AdModal';
import RuleRegisterModal from '../components/ad-operation/RuleRegisterModal';

const PAGE_SIZE = 10;
const TABS: { key: OperationTab; label: string }[] = [
  { key: 'campaign', label: '캠페인' },
  { key: 'adgroup', label: '광고그룹' },
  { key: 'ad', label: '광고' },
];

// 더미 데이터 깊은 복사 (가변 복사본)
function cloneData(): Record<OperationTab, AdItem[]> {
  return {
    campaign: SAMPLE_DATA.campaign.map((r) => ({ ...r })),
    adgroup: SAMPLE_DATA.adgroup.map((r) => ({ ...r })),
    ad: SAMPLE_DATA.ad.map((r) => ({ ...r })),
  };
}

export default function AdOperationPage() {
  const { selectedId: advertiserId } = useAdvertiser();
  const [currentTab, setCurrentTab] = useState<OperationTab>('campaign');
  const [data, setData] = useState<Record<OperationTab, AdItem[]>>(cloneData);
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [page, setPage] = useState(1);
  const [syncingIds, setSyncingIds] = useState<Set<number>>(new Set());
  const [highlightIds, setHighlightIds] = useState<number[]>([]);

  const campaignModal = useModal();
  const adGroupModal = useModal();
  const adModal = useModal();
  const ruleModal = useModal();

  // 광고주 선택 또는 탭 전환 시 데이터 로드 시뮬레이션
  useEffect(() => {
    if (advertiserId == null) return;
    setLoading(true);
    setSelectedIds(new Set());
    setPage(1);
    // TODO(Phase2): adSchedulerApi.fetchAdItems(currentTab, advertiserId)
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [advertiserId, currentTab]);

  const rows = data[currentTab];
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const pagedRows = useMemo(() => rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [rows, page]);

  const selectedItems = rows.filter((r) => selectedIds.has(r.id));
  const isMixedMedia = useMemo(
    () => new Set(selectedItems.map((r) => r.media)).size > 1,
    [selectedItems]
  );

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

  const toggleStatus = (id: number, checked: boolean) => {
    // TODO(Phase2): adSchedulerApi.updateStatus(currentTab, id, status)
    setData((prev) => ({
      ...prev,
      [currentTab]: prev[currentTab].map((r) => (r.id === id ? { ...r, status: checked ? 'ENABLED' : 'PAUSED' } : r)),
    }));
  };

  const syncRow = (id: number) => {
    // TODO(Phase2): adSchedulerApi.syncItem(currentTab, id)
    setSyncingIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setSyncingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 1200);
  };

  const syncAll = () => {
    // TODO(Phase2): adSchedulerApi.syncAll(currentTab, advertiserId)
    const ids = pagedRows.map((r) => r.id);
    setSyncingIds(new Set(ids));
    setTimeout(() => setSyncingIds(new Set()), 1200);
  };

  const deleteSelected = () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`선택한 ${selectedIds.size}개 항목을 삭제하시겠습니까?`)) return;
    // TODO(Phase2): adSchedulerApi.deleteItems(currentTab, [...selectedIds])
    setData((prev) => ({
      ...prev,
      [currentTab]: prev[currentTab].filter((r) => !selectedIds.has(r.id)),
    }));
    setSelectedIds(new Set());
  };

  const handleSettingConfirm = (newRows: AdItem[]) => {
    setData((prev) => ({ ...prev, [currentTab]: [...newRows, ...prev[currentTab]] }));
    setPage(1);
    const ids = newRows.map((r) => r.id);
    setHighlightIds(ids);
    setTimeout(() => setHighlightIds([]), 1600);
  };

  const openRuleModal = () => {
    if (selectedIds.size === 0) {
      alert('규칙을 등록할 항목을 선택하세요.');
      return;
    }
    ruleModal.openModal();
  };

  const handleRuleSave = (payload: RuleRegisterPayload) => {
    // TODO(Phase2): adSchedulerApi.createRule(payload) — 선택 행의 ruleCount 증가는 백엔드 응답으로 갱신
    setData((prev) => ({
      ...prev,
      [currentTab]: prev[currentTab].map((r) =>
        payload.targetIds.includes(r.id) ? { ...r, ruleCount: r.ruleCount + 1 } : r
      ),
    }));
    setSelectedIds(new Set());
  };

  const currentSettingBtn = () => {
    if (currentTab === 'campaign')
      return (
        <button type="button" className="btn btn-primary" onClick={campaignModal.openModal}>
          캠페인 설정
        </button>
      );
    if (currentTab === 'adgroup')
      return (
        <button type="button" className="btn btn-primary" onClick={adGroupModal.openModal}>
          광고그룹 설정
        </button>
      );
    return (
      <button type="button" className="btn btn-primary" onClick={adModal.openModal}>
        광고 설정
      </button>
    );
  };

  return (
    <div>
      <div className="content-header">
        <h2 className="content-title">광고 운영</h2>
        <div className="breadcrumb">
          <a href="#" onClick={(e) => e.preventDefault()}>홈</a>
          <span>/</span>
          <span>광고 운영 시스템</span>
          <span>/</span>
          <span>광고 운영</span>
        </div>
      </div>

      <div className="page-header">
        <div>
          <h2>광고 운영</h2>
          <p className="page-description">광고주의 캠페인·광고그룹·광고를 관리합니다</p>
        </div>
        <div className="page-header-actions">
          <button type="button" className="btn btn-outline" onClick={syncAll} disabled={advertiserId == null}>
            <i className="fas fa-sync-alt" /> 전체 동기화
          </button>
          {advertiserId != null && currentSettingBtn()}
        </div>
      </div>

      {advertiserId == null ? (
        <div className="card">
          <div className="card-body">
            <div className="empty-state">
              <div className="empty-state-icon">
                <i className="fas fa-user-tie" style={{ color: '#003459' }} />
              </div>
              <div className="empty-state-text">상단에서 광고주를 선택하면 데이터가 표시됩니다.</div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="card-tabs">
            <div className="tab-nav">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  className={`tab-btn ${currentTab === t.key ? 'active' : ''}`}
                  onClick={() => setCurrentTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card card-tabs-body">
            <div className="card-body">
              <div className="table-action-bar">
                <div className="table-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    disabled={selectedIds.size === 0 || isMixedMedia}
                    title={isMixedMedia ? '매체가 다른 항목이 포함되어 있습니다. 같은 매체끼리만 선택하세요.' : undefined}
                    onClick={openRuleModal}
                  >
                    <i className="fas fa-plus-circle" /> 규칙등록
                  </button>
                  <button type="button" className="btn btn-sm btn-danger" disabled={selectedIds.size === 0} onClick={deleteSelected}>
                    <i className="fas fa-trash-alt" /> 선택 삭제
                  </button>
                  <span className="count-info" style={{ marginLeft: 8 }}>
                    총 <strong>{rows.length}</strong>개
                  </span>
                </div>
              </div>

              <AdOperationTable
                tab={currentTab}
                rows={pagedRows}
                loading={loading}
                selectedIds={selectedIds}
                syncingIds={syncingIds}
                onToggleSelect={toggleSelect}
                onToggleSelectAll={toggleSelectAll}
                onToggleStatus={toggleStatus}
                onSyncRow={syncRow}
                highlightIds={highlightIds}
              />
            </div>
          </div>

          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      <CampaignModal open={campaignModal.open} onClose={campaignModal.closeModal} onConfirm={handleSettingConfirm} />
      <AdGroupModal open={adGroupModal.open} onClose={adGroupModal.closeModal} onConfirm={handleSettingConfirm} />
      <AdModal open={adModal.open} onClose={adModal.closeModal} onConfirm={handleSettingConfirm} />
      <RuleRegisterModal
        open={ruleModal.open}
        onClose={ruleModal.closeModal}
        selectedItems={selectedItems}
        tab={currentTab}
        onSave={handleRuleSave}
      />
    </div>
  );
}
