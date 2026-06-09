import { useState } from 'react';
import type { CatalogItem } from '../../data/dummyData';

// 검색 + 다중선택 리스트 + 전체선택/해제 + 선택 태그를 묶은 캐스케이딩 단계 컴포넌트.
// 설정 모달(CampaignModal/AdGroupModal/AdModal) 공통.
export interface CascadeItem extends CatalogItem {
  subLabel?: string; // [캠페인명] 등 보조 표기
}

interface CascadeSelectProps {
  stepNo: number;
  title: string;
  placeholder: string;
  items: CascadeItem[]; // 선택 가능한 전체 목록
  selectedIds: Set<string>; // 현재 선택된 id 집합
  onChange: (selectedIds: Set<string>) => void;
  visible: boolean;
  emptyHint: string; // 상위 미선택 시 안내
}

export default function CascadeSelect({
  stepNo,
  title,
  placeholder,
  items,
  selectedIds,
  onChange,
  visible,
  emptyHint,
}: CascadeSelectProps) {
  const [search, setSearch] = useState('');
  if (!visible) return null;

  const filtered = items.filter((it) => it.name.toLowerCase().includes(search.toLowerCase()));

  const toggle = (id: string) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    onChange(next);
  };
  const selectAll = () => onChange(new Set(items.map((it) => it.id)));
  const deselectAll = () => onChange(new Set());

  const selectedItems = items.filter((it) => selectedIds.has(it.id));

  return (
    <div className="cascade-step visible">
      <div className="cascade-step-title">
        <span className="step-no">{stepNo}</span>
        {title}
        <span className="sel-count">{selectedIds.size ? `(${selectedIds.size}개 선택됨)` : ''}</span>
      </div>
      <div className="list-actions">
        <button type="button" className="btn btn-sm btn-secondary" onClick={selectAll}>
          전체 선택
        </button>
        <button type="button" className="btn btn-sm btn-secondary" onClick={deselectAll}>
          전체 해제
        </button>
      </div>
      <div className="list-search-wrap">
        <input
          type="text"
          className="list-search-input"
          placeholder={placeholder}
          autoComplete="off"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
        />
        <i className="fas fa-search list-search-icon" />
      </div>
      <div className="item-select-list">
        {items.length === 0 ? (
          <div className="item-empty">{emptyHint}</div>
        ) : filtered.length === 0 ? (
          <div className="item-empty">항목이 없습니다</div>
        ) : (
          filtered.map((it) => (
            <label key={it.id} className="item-row">
              <input type="checkbox" checked={selectedIds.has(it.id)} onChange={() => toggle(it.id)} />
              <span>{it.name}</span>
              {it.subLabel && <span className="sub-label">[{it.subLabel}]</span>}
            </label>
          ))
        )}
      </div>
      <div className="selected-tags">
        {selectedItems.map((it) => (
          <span key={it.id} className="selected-tag">
            {it.name}
            <button type="button" className="tag-remove" onClick={() => toggle(it.id)} aria-label="해제">
              &times;
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
