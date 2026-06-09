import type { MouseEvent } from 'react';

interface StatusToggleProps {
  id: string | number;
  checked: boolean; // true=ENABLED / active
  onChange: (checked: boolean) => void;
  stopRowClick?: boolean; // 규칙 테이블 행 클릭과 분리 시 true
}

export default function StatusToggle({ id, checked, onChange, stopRowClick }: StatusToggleProps) {
  const handleLabelClick = (e: MouseEvent) => {
    if (stopRowClick) e.stopPropagation();
  };
  return (
    <div className="toggle-wrap">
      <input
        type="checkbox"
        className="toggle-input"
        id={`toggle_${id}`}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        onClick={(e) => stopRowClick && e.stopPropagation()}
      />
      <label className="toggle-label" htmlFor={`toggle_${id}`} onClick={handleLabelClick} />
    </div>
  );
}
