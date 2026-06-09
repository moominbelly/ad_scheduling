import type { MediaCode } from '../../types/common';
import { MEDIA_CODES, MEDIA_MAP } from '../../types/common';

interface MediaCardGroupProps {
  selected: MediaCode | null;
  onSelect: (media: MediaCode) => void;
}

// 설정 모달 1단계: 운영 매체 선택 카드
export default function MediaCardGroup({ selected, onSelect }: MediaCardGroupProps) {
  return (
    <div className="form-group">
      <label className="form-label">
        <span className="step-no">1</span> 운영 매체 선택
      </label>
      <div className="media-card-group">
        {MEDIA_CODES.map((code) => {
          const meta = MEDIA_MAP[code];
          return (
            <div
              key={code}
              className={`media-card ${meta.badgeClass} ${selected === code ? 'selected' : ''}`}
              onClick={() => onSelect(code)}
            >
              <span className="media-icon">
                <i className={meta.iconClass} />
              </span>
              {meta.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
