import type { MediaCode } from '../../types/common';
import { MEDIA_MAP } from '../../types/common';

interface MediaBadgeProps {
  media: MediaCode;
}

export default function MediaBadge({ media }: MediaBadgeProps) {
  const meta = MEDIA_MAP[media];
  return <span className={`media-badge ${meta.badgeClass}`}>{meta.label}</span>;
}
