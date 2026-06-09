import type { ItemType, RuleFilter, RuleStatus, RuleType } from '../../types/rule';
import type { MediaCode } from '../../types/common';
import { MEDIA_CODES, MEDIA_MAP } from '../../types/common';
import { ITEM_LABEL, RULE_LABEL } from '../../data/dummyData';

interface RuleFilterBarProps {
  value: RuleFilter;
  onChange: (next: RuleFilter) => void;
  onSearch: () => void;
}

const ITEM_TYPES: ItemType[] = ['campaign', 'adgroup', 'ad'];
const RULE_TYPES: RuleType[] = ['toggle', 'bid', 'budget'];

export default function RuleFilterBar({ value, onChange, onSearch }: RuleFilterBarProps) {
  const set = <K extends keyof RuleFilter>(key: K, v: RuleFilter[K]) => onChange({ ...value, [key]: v });

  return (
    <div className="card">
      <div className="card-body">
        <div className="filter-bar">
          <div className="filter-item">
            <label>매체</label>
            <select className="select" value={value.media} onChange={(e) => set('media', e.target.value as MediaCode | '')}>
              <option value="">전체</option>
              {MEDIA_CODES.map((m) => (
                <option key={m} value={m}>
                  {MEDIA_MAP[m].label}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <label>항목</label>
            <select className="select" value={value.itemType} onChange={(e) => set('itemType', e.target.value as ItemType | '')}>
              <option value="">전체</option>
              {ITEM_TYPES.map((it) => (
                <option key={it} value={it}>
                  {ITEM_LABEL[it]}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <label>규칙유형</label>
            <select className="select" value={value.ruleType} onChange={(e) => set('ruleType', e.target.value as RuleType | '')}>
              <option value="">전체</option>
              {RULE_TYPES.map((rt) => (
                <option key={rt} value={rt}>
                  {RULE_LABEL[rt]}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <label>규칙상태</label>
            <select className="select" value={value.ruleStatus} onChange={(e) => set('ruleStatus', e.target.value as RuleStatus | '')}>
              <option value="">전체</option>
              <option value="active">활성</option>
              <option value="inactive">비활성</option>
            </select>
          </div>
          <div className="filter-item">
            <label>캠페인명</label>
            <input
              type="text"
              className="input"
              value={value.campaign}
              onChange={(e) => set('campaign', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSearch())}
            />
          </div>
          <div className="filter-item">
            <label>광고그룹명</label>
            <input
              type="text"
              className="input"
              value={value.adgroup}
              onChange={(e) => set('adgroup', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSearch())}
            />
          </div>
          <div className="filter-item">
            <label>광고명</label>
            <input
              type="text"
              className="input"
              value={value.ad}
              onChange={(e) => set('ad', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSearch())}
            />
          </div>
          <button type="button" className="btn btn-primary" onClick={onSearch}>
            <i className="fas fa-search" /> 조회
          </button>
        </div>
      </div>
    </div>
  );
}
