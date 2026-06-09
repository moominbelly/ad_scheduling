import { useState } from 'react';
import type { MediaCode } from '../../types/common';
import type { AdItem } from '../../types/ad';
import { AD_CATALOG, nextNewId, nowStr } from '../../data/dummyData';
import Modal from '../common/Modal';
import MediaCardGroup from './MediaCardGroup';
import CascadeSelect from './CascadeSelect';

interface SettingModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (rows: AdItem[]) => void; // 생성된 신규 행을 부모에 전달
}

export default function CampaignModal({ open, onClose, onConfirm }: SettingModalProps) {
  const [media, setMedia] = useState<MediaCode | null>(null);
  const [selCampaigns, setSelCampaigns] = useState<Set<string>>(new Set());

  const reset = () => {
    setMedia(null);
    setSelCampaigns(new Set());
  };
  const close = () => {
    reset();
    onClose();
  };

  const campaigns = media ? AD_CATALOG[media].campaigns : [];

  const handleConfirm = () => {
    if (!media || selCampaigns.size === 0) {
      alert('매체와 캠페인을 1개 이상 선택하세요.');
      return;
    }
    const rows: AdItem[] = campaigns
      .filter((c) => selCampaigns.has(c.id))
      .map((c) => ({
        id: nextNewId(),
        syncAt: nowStr(),
        status: 'ENABLED',
        media,
        campaignName: c.name,
        ruleCount: 0,
        bidName: '-',
        bidPrice: null,
        budget: null,
      }));
    // TODO(Phase2): adSchedulerApi.createItems('campaign', rows)
    onConfirm(rows);
    close();
  };

  return (
    <Modal
      open={open}
      width={700}
      onClose={close}
      title={
        <>
          <i className="fas fa-bullhorn" style={{ color: '#003459', marginRight: 6 }} />
          캠페인 설정
        </>
      }
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={close}>
            취소
          </button>
          <button type="button" className="btn btn-primary" onClick={handleConfirm}>
            확인
          </button>
        </>
      }
    >
      <MediaCardGroup
        selected={media}
        onSelect={(m) => {
          setMedia(m);
          setSelCampaigns(new Set());
        }}
      />
      <CascadeSelect
        stepNo={2}
        title="캠페인 선택"
        placeholder="캠페인 검색..."
        items={campaigns}
        selectedIds={selCampaigns}
        onChange={setSelCampaigns}
        visible={!!media}
        emptyHint="매체를 먼저 선택하세요"
      />
    </Modal>
  );
}
