import type { Advertiser } from '../../types/common';

interface GNBProps {
  advertisers: Advertiser[];
  selectedAdvertiserId: number | null;
  onChangeAdvertiser: (id: number | null) => void;
  userName: string;
  onLogout: () => void;
}

export default function GNB({ advertisers, selectedAdvertiserId, onChangeAdvertiser, userName, onLogout }: GNBProps) {
  return (
    <header className="gnb">
      <div className="gnb-inner">
        <h1 className="logo">Admin System</h1>
        <div className="advertiser-select">
          <select
            className="select"
            value={selectedAdvertiserId ?? ''}
            onChange={(e) => onChangeAdvertiser(Number(e.target.value) || null)}
          >
            <option value="">광고주 선택</option>
            {advertisers.map((adv) => (
              <option key={adv.id} value={adv.id}>
                {adv.name}
              </option>
            ))}
          </select>
        </div>
        <div className="user-area">
          <span>{userName}</span>
          <button type="button" className="btn btn-sm btn-outline" onClick={onLogout}>
            로그아웃
          </button>
        </div>
      </div>
    </header>
  );
}
