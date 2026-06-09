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

export default function AdModal({ open, onClose, onConfirm }: SettingModalProps) {
  const [media, setMedia] = useState<MediaCode | null>(null);
  const [selCampaigns, setSelCampaigns] = useState<Set<string>>(new Set());
  const [selAdGroups, setSelAdGroups] = useState<Set<string>>(new Set());
  const [selAds, setSelAds] = useState<Set<string>>(new Set());

  const reset = () => {
    setMedia(null);
    setSelCampaigns(new Set());
    setSelAdGroups(new Set());
    setSelAds(new Set());
  };
  const close = () => {
    reset();
    onClose();
  };

  const catalog = media ? AD_CATALOG[media] : null;
  const campaigns = catalog?.campaigns ?? [];

  // 광고그룹 목록 (캠페인명 보존)
  const adGroupItems: CascadeItem[] = catalog
    ? campaigns
        .filter((c) => selCampaigns.has(c.id))
        .flatMap((c) => (catalog.adgroups[c.id] ?? []).map((ag) => ({ ...ag, subLabel: c.name })))
    : [];
  const agCampaignMap = new Map<string, string>();
  if (catalog) {
    campaigns
      .filter((c) => selCampaigns.has(c.id))
      .forEach((c) => (catalog.adgroups[c.id] ?? []).forEach((ag) => agCampaignMap.set(ag.id, c.name)));
  }

  // 광고 목록 (광고그룹명/캠페인명 보존)
  const adItems: CascadeItem[] = catalog
    ? adGroupItems
        .filter((ag) => selAdGroups.has(ag.id))
        .flatMap((ag) => (catalog.ads[ag.id] ?? []).map((a) => ({ ...a, subLabel: ag.name })))
    : [];
  const adMetaMap = new Map<string, { adGroupName: string; campaignName: string }>();
  if (catalog) {
    adGroupItems
      .filter((ag) => selAdGroups.has(ag.id))
      .forEach((ag) =>
        (catalog.ads[ag.id] ?? []).forEach((a) =>
          adMetaMap.set(a.id, { adGroupName: ag.name, campaignName: agCampaignMap.get(ag.id) ?? '-' })
        )
      );
  }

  const handleConfirm = () => {
    if (!media || selAds.size === 0) {
      alert('매체와 광고를 1개 이상 선택하세요.');
      return;
    }
    const rows: AdItem[] = adItems
      .filter((a) => selAds.has(a.id))
      .map((a) => {
        const meta = adMetaMap.get(a.id);
        return {
          id: nextNewId(),
          syncAt: nowStr(),
          status: 'ENABLED' as const,
          media,
          campaignName: meta?.campaignName ?? '-',
          adGroupName: meta?.adGroupName ?? '-',
          adName: a.name,
          ruleCount: 0,
          bidName: '-',
          bidPrice: null,
          budget: null,
        };
      });
    // TODO(Phase2): adSchedulerApi.createItems('ad', rows)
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
          <i className="fas fa-ad" style={{ color: '#003459', marginRight: 6 }} />
          광고 설정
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
          setSelAds(new Set());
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
          setSelAdGroups(new Set());
          setSelAds(new Set());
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
        onChange={(next) => {
          setSelAdGroups(next);
          setSelAds(new Set());
        }}
        visible={selCampaigns.size > 0}
        emptyHint="캠페인을 먼저 선택하세요"
      />
      <CascadeSelect
        stepNo={4}
        title="광고 선택"
        placeholder="광고 검색..."
        items={adItems}
        selectedIds={selAds}
        onChange={setSelAds}
        visible={selAdGroups.size > 0}
        emptyHint="광고그룹을 먼저 선택하세요"
      />
    </Modal>
  );
}
