import type { Rule } from '../../types/rule';
import { CHANGE_LABEL, DAY_LABEL, DAY_ORDER, RULE_LABEL, SYNC_ICON, SYNC_LABEL, ITEM_LABEL } from '../../data/dummyData';
import MediaBadge from '../common/MediaBadge';
import StatusToggle from '../common/StatusToggle';
import SyncIcon from '../common/SyncIcon';

interface RuleTableProps {
  rows: Rule[];
  selectedIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onToggleSelectAll: (checked: boolean) => void;
  onToggleStatus: (id: number, active: boolean) => void;
  onSyncRow: (id: number) => void;
  onRowClick: (id: number) => void;
}

function ruleSummary(r: Rule): string {
  if (r.ruleType === 'toggle') return r.toggleAction === 'on' ? '켜기' : '끄기';
  const unit = r.changeType === 'increase_pct' || r.changeType === 'decrease_pct' ? '%' : '원';
  const label = r.changeType ? CHANGE_LABEL[r.changeType] : '';
  return `${RULE_LABEL[r.ruleType]} · ${label} ${r.changeVal?.toLocaleString() ?? ''}${unit}`;
}

function timeLabel(r: Rule): string {
  const dayStr = DAY_ORDER.filter((d) => r.days.includes(d))
    .map((d) => DAY_LABEL[d])
    .join('·');
  return `${dayStr} ${r.timeFrom}:00~${r.timeTo}:00`;
}

export default function RuleTable({
  rows,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onToggleStatus,
  onSyncRow,
  onRowClick,
}: RuleTableProps) {
  const allChecked = rows.length > 0 && rows.every((r) => selectedIds.has(r.id));

  return (
    <div className="table-responsive">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th className="check-col">
              <input type="checkbox" checked={allChecked} onChange={(e) => onToggleSelectAll(e.target.checked)} aria-label="전체 선택" />
            </th>
            <th style={{ width: 80 }}>규칙상태</th>
            <th style={{ width: 70 }}>매체</th>
            <th style={{ width: 80 }}>항목</th>
            <th>캠페인명</th>
            <th>광고그룹명</th>
            <th>광고명</th>
            <th style={{ minWidth: 160 }}>입찰 규칙</th>
            <th style={{ width: 130 }}>업데이트 시간</th>
            <th style={{ width: 120 }}>동기화 상태</th>
            <th style={{ width: 60 }}>액션</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={11} className="empty-state">
                <div className="empty-state-icon">
                  <i className="fas fa-folder-open" style={{ color: '#dee2e6' }} />
                </div>
                <div className="empty-state-text">조회된 데이터가 없습니다</div>
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr key={r.id} onClick={() => onRowClick(r.id)} style={{ cursor: 'pointer' }}>
                <td className="check-col" onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" checked={selectedIds.has(r.id)} onChange={() => onToggleSelect(r.id)} aria-label={`규칙 ${r.id} 선택`} />
                </td>
                <td className="text-center">
                  <StatusToggle id={r.id} checked={r.ruleStatus === 'active'} onChange={(c) => onToggleStatus(r.id, c)} stopRowClick />
                </td>
                <td className="text-center">
                  <MediaBadge media={r.media} />
                </td>
                <td className="text-center">
                  <span className={`item-badge ${r.itemType}`}>{ITEM_LABEL[r.itemType]}</span>
                </td>
                <td>{r.campaign}</td>
                <td>{r.adgroup}</td>
                <td>{r.ad}</td>
                <td>
                  <span className={`rule-tag ${r.ruleType}`}>{ruleSummary(r)}</span>
                  <span className="rule-time">{timeLabel(r)}</span>
                </td>
                <td>{r.updatedAt}</td>
                <td>
                  <span className={`sync-badge ${r.syncStatus}`}>
                    <i className={`fas ${SYNC_ICON[r.syncStatus]}`} /> {SYNC_LABEL[r.syncStatus]}
                  </span>
                  <span className="sync-time">{r.syncedAt ?? '-'}</span>
                </td>
                <td className="text-center" onClick={(e) => e.stopPropagation()}>
                  <SyncIcon syncing={r.syncStatus === 'syncing'} onClick={() => onSyncRow(r.id)} stopRowClick />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
