import { useEffect } from 'react';
import type { ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  footer?: ReactNode; // 버튼 영역
  width?: number; // 기본 540
  headerExtra?: ReactNode; // 스텝 인디케이터 등 타이틀 우측 삽입
  children: ReactNode; // modal-body 내용
}

export default function Modal({ open, title, onClose, footer, width = 540, headerExtra, children }: ModalProps) {
  // ESC 키로 닫기
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className="modal-dim active" onClick={onClose} />
      <div className="modal active" style={{ width }} role="dialog" aria-modal="true">
        <div className="modal-header">
          <div className="modal-header-left">
            <h3 className="modal-title">{title}</h3>
            {headerExtra}
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="닫기">
            &times;
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </>
  );
}
