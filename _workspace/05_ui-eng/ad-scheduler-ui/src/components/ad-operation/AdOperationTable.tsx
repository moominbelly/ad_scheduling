import type { AdItem, OperationTab } from '../../types/ad';
import { formatWon } from '../../data/dummyData';
import MediaBadge from '../common/MediaBadge';
import StatusToggle from '../common/StatusToggle';
import SyncIcon from '../common/SyncIcon';

interface AdOperationTableProps {
  tab: OperationTab;
  rows: AdItem[];
  loading: boolean;
  selectedIds: Set<number>;
  syncingIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onToggleSelectAll: (checked: boolean) => void;
  onToggleStatus: (id: number, checked: boolean) => void; // 규칙 on/off
  onSyncRow: (id: number) => void;
  highlightIds?: number[]; // 신규 추가 행 하이라이트
}

export default function AdOperationTable({
  tab,
  rows,
  loading,
  selectedIds,
  syncingIds,
  onToggleSelect,
  onToggleSelectAll,
  onToggleStatus,
  onSyncRow,
  highlightIds = [],
}: AdOperationTableProps) {
  const showAdGroup = tab === 'adgroup' || tab === 'ad';
  const showAd = tab === 'ad';
  const colCount = 8 + (showAdGroup ? 1 : 0) + (showAd ? 1 : 0);
  const allChecked = rows.length > 0 && rows.every((r) => selectedIds.has(r.id));
  const highlightSet = new Set(highlightIds);

  if (loading) {
    return (
      <div className="loading-state">
        <i className="fas fa-spinner fa-spin" /> 데이터를 불러오는 중...
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th className="check-col">
              <input
                type="checkbox"
                checked={allChecked}
                onChange={(e) => onToggleSelectAll(e.target.checked)}
                aria-label="전체 선택"
              />
            </th>
            <th style={{ width: 52 }}>동기화</th>
            <th style={{ width: 90 }}>규칙 on/off</th>
            <th style={{ width: 80 }}>매체</th>
            <th>캠페인</th>
            {showAdGroup && <th style={{ minWidth: 120 }}>광고그룹</th>}
            {showAd && <th style={{ minWidth: 120 }}>광고</th>}
            <th style={{ width: 100 }}>규칙</th>
            <th style={{ width: 130 }}>입찰명</th>
            <th style={{ width: 100 }}>입찰가</th>
            <th style={{ width: 110 }}>예산</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={colCount} className="empty-state">
                <div className="empty-state-icon">
                  <i className="fas fa-folder-open" style={{ color: '#dee2e6' }} />
                </div>
                <div className="empty-state-text">조회된 데이터가 없습니다</div>
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr key={r.id} className={highlightSet.has(r.id) ? 'flash-green' : ''}>
                <td className="check-col">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(r.id)}
                    onChange={() => onToggleSelect(r.id)}
                    aria-label={`행 ${r.id} 선택`}
                  />
                </td>
                <td className="text-center">
                  <SyncIcon syncing={syncingIds.has(r.id)} onClick={() => onSyncRow(r.id)} />
                </td>
                <td className="text-center">
                  <StatusToggle id={r.id} checked={r.status === 'ENABLED'} onChange={(c) => onToggleStatus(r.id, c)} />
                </td>
                <td className="text-center">
                  <MediaBadge media={r.media} />
                </td>
                <td>{r.campaignName}</td>
                {showAdGroup && <td>{r.adGroupName ?? '-'}</td>}
                {showAd && <td>{r.adName ?? '-'}</td>}
                <td className="text-center">
                  <span style={{ color: r.ruleCount ? '#212529' : '#adb5bd' }}>{r.ruleCount}</span>
                </td>
                <td>{r.bidName}</td>
                <td className="text-right">
                  <span className={`bid-amount ${r.bidPrice == null ? 'not-set' : ''}`}>{formatWon(r.bidPrice)}</span>
                </td>
                <td className="text-right">
                  <span className={`bid-amount ${r.budget == null ? 'not-set' : ''}`}>{formatWon(r.budget)}</span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
