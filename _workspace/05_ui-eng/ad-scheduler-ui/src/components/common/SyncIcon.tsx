import type { MouseEvent } from 'react';

interface SyncIconProps {
  syncing?: boolean; // true면 spin 애니메이션 + disabled
  onClick: () => void;
  title?: string; // 기본 '동기화'
  stopRowClick?: boolean;
}

export default function SyncIcon({ syncing = false, onClick, title = '동기화', stopRowClick }: SyncIconProps) {
  const handleClick = (e: MouseEvent) => {
    if (stopRowClick) e.stopPropagation();
    onClick();
  };
  return (
    <button
      type="button"
      className={`sync-icon ${syncing ? 'syncing' : ''}`}
      disabled={syncing}
      onClick={handleClick}
      title={title}
      aria-label={title}
    >
      <i className="fas fa-sync-alt" />
    </button>
  );
}
