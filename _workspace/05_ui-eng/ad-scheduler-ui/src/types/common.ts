// 매체 코드 (백엔드 enum과 동일 표기, 대문자)
export type MediaCode = 'NAVER' | 'KAKAO' | 'GOOGLE' | 'META';

// 매체 메타 정보 (배지 색/아이콘/라벨)
export interface MediaMeta {
  code: MediaCode;
  label: string; // '네이버' 등 한글 표시명
  badgeClass: string; // 'naver' | 'kakao' | 'google' | 'meta' (CSS 클래스 suffix)
  iconClass: string; // Font Awesome 클래스
}

// 매체 단일 소스. 모든 화면이 이 맵을 공유한다.
export const MEDIA_MAP: Record<MediaCode, MediaMeta> = {
  NAVER: { code: 'NAVER', label: '네이버', badgeClass: 'naver', iconClass: 'fas fa-n' },
  KAKAO: { code: 'KAKAO', label: '카카오', badgeClass: 'kakao', iconClass: 'fas fa-k' },
  GOOGLE: { code: 'GOOGLE', label: '구글', badgeClass: 'google', iconClass: 'fab fa-google' },
  META: { code: 'META', label: '메타', badgeClass: 'meta', iconClass: 'fab fa-meta' },
};

export const MEDIA_CODES: MediaCode[] = ['NAVER', 'KAKAO', 'GOOGLE', 'META'];

// 광고주
export interface Advertiser {
  id: number;
  name: string;
}

// 매체별 규칙 적용 가능 여부
export interface MediaCapability {
  status: boolean; // 광고 ON/OFF 지원
  bid: boolean; // 입찰가 변경 지원
  budget: boolean; // 예산 변경 지원
}

// API 공통 응답 래퍼 (Phase 2)
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string | null;
}

// 페이지네이션 응답 (Phase 2)
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number; // 0-based
  size: number;
}
