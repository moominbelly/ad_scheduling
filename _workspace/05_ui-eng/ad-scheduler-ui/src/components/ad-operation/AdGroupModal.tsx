import { useState } from 'react';
import type { MediaCode } from '../../types/common';
import type { AdItem } from '../../types/ad';
import { AD_CATALOG, nextNewId, nowStr } from '../../data/dummyData';
import Modal from '../common/Modal';
import MediaCardGroup from './MediaCardGroup';
import CascadeSelect from './CascadeSelect';
import type { CascadeItem } from './CascadeSelect';

interface SettingModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (rows: AdItem[]) => void;
}

export default function AdGroupModal({ open, onClose, onConfirm }: SettingModalProps) {
  const [media, setMedia] = useState<MediaCode | null>(null);
  const [selCampaigns, setSelCampaigns] = useState<Set<string>>(new Set());
  const [selAdGroups, setSelAdGroups] = useState<Set<string>>(new Set());

  const reset = () => {
    setMedia(null);
    setSelCampaigns(new Set());
    setSelAdGroups(new Set());
  };
  const close = () => {
    reset();
    onClose();
  };

  const catalog = media ? AD_CATALOG[media] : null;
  const campaigns = catalog?.campaigns ?? [];

  // 선택 캠페인들의 광고그룹 병합 (캠페인명 보존)
  const adGroupItems: CascadeItem[] = catalog
    ? campaigns
        .filter((c) => selCampaigns.has(c.id))
        .flatMap((c) => (catalog.adgroups[c.id] ?? []).map((ag) => ({ ...ag, subLabel: c.name })))
    : [];

  const adGroupCampaignMap = new Map<string, string>();
  if (catalog) {
    campaigns
      .filter((c) => selCampaigns.has(c.id))
      .forEach((c) => (catalog.adgroups[c.id] ?? []).forEach((ag) => adGroupCampaignMap.set(ag.id, c.name)));
  }

  const handleConfirm = () => {
    if (!media || selAdGroups.size === 0) {
      alert('매체와 광고그룹을 1개 이상 선택하세요.');
      return;
    }
    const rows: AdItem[] = adGroupItems
      .filter((ag) => selAdGroups.has(ag.id))
      .map((ag) => ({
        id: nextNewId(),
        syncAt: nowStr(),
        status: 'ENABLED',
        media,
        campaignName: adGroupCampaignMap.get(ag.id) ?? '-',
        adGroupName: ag.name,
        ruleCount: 0,
        bidName: '-',
        bidPrice: null,
        budget: null,
      }));
    // TODO(Phase2): adSchedulerApi.createItems('adgroup', rows)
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
          <i className="fas fa-layer-group" style={{ color: '#003459', marginRight: 6 }} />
          광고그룹 설정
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
          setSelAdGroups(new Set());
        }}
      />
      <CascadeSelect
        stepNo={2}
        title="캠페인 선택"
        placeholder="캠페인 검색..."
        items={campaigns}
        selectedIds={selCampaigns}
        onChange={(next) => {
          setSelCampaigns(next);
          setSelAdGroups(new Set()); // 상위 변경 시 하위 초기화
        }}
        visible={!!media}
        emptyHint="매체를 먼저 선택하세요"
      />
      <CascadeSelect
        stepNo={3}
        title="광고그룹 선택"
        placeholder="광고그룹 검색..."
        items={adGroupItems}
        selectedIds={selAdGroups}
        onChange={setSelAdGroups}
        visible={selCampaigns.size > 0}
        emptyHint="캠페인을 먼저 선택하세요"
      />
    </Modal>
  );
}
