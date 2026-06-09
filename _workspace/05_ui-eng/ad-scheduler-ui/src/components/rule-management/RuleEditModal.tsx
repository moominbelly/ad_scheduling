import { useEffect, useState } from 'react';
import type { ChangeType, DayCode, Rule, ToggleAction } from '../../types/rule';
import { MEDIA_MAP } from '../../types/common';
import { ITEM_LABEL, RULE_LABEL, nowStr } from '../../data/dummyData';
import Modal from '../common/Modal';
import TimeSettingFieldset from '../common/TimeSettingFieldset';
import ChangePreview from '../common/ChangePreview';

interface RuleEditModalProps {
  open: boolean;
  rule: Rule | null;
  onClose: () => void;
  onSave: (updated: Rule) => void;
}

const CHANGE_OPTIONS: { value: ChangeType; label: string }[] = [
  { value: 'fixed', label: '고정값으로 변경' },
  { value: 'increase_amount', label: '금액 증가' },
  { value: 'decrease_amount', label: '금액 감소' },
  { value: 'increase_pct', label: '비율 증가 (%)' },
  { value: 'decrease_pct', label: '비율 감소 (%)' },
];

export default function RuleEditModal({ open, rule, onClose, onSave }: RuleEditModalProps) {
  const [toggleAction, setToggleAction] = useState<ToggleAction>('on');
  const [changeType, setChangeType] = useState<ChangeType>('fixed');
  const [changeVal, setChangeVal] = useState('');
  const [days, setDays] = useState<DayCode[]>([]);
  const [timeFrom, setTimeFrom] = useState('00');
  const [timeTo, setTimeTo] = useState('23');
  const [allDay, setAllDay] = useState(false);

  // rule 값으로 초기화
  useEffect(() => {
    if (!rule) return;
    setToggleAction(rule.toggleAction ?? 'on');
    setChangeType(rule.changeType ?? 'fixed');
    setChangeVal(rule.changeVal != null ? String(rule.changeVal) : '');
    setDays([...rule.days]);
    setTimeFrom(rule.timeFrom);
    setTimeTo(rule.timeTo);
    setAllDay(rule.timeFrom === '00' && rule.timeTo === '23');
  }, [rule]);

  if (!rule) return null;

  const handleSave = () => {
    const updated: Rule = {
      ...rule,
      toggleAction: rule.ruleType === 'toggle' ? toggleAction : null,
      changeType: rule.ruleType === 'toggle' ? null : changeType,
      changeVal: rule.ruleType === 'toggle' ? null : changeVal === '' ? null : Number(changeVal),
      days,
      timeFrom,
      timeTo,
      updatedAt: nowStr(),
      syncStatus: 'unsynced', // 수정 후 미동기화 전환
      syncedAt: null,
    };
    // TODO(Phase2): adSchedulerApi.updateRule(rule.id, updated)
    onSave(updated);
    onClose();
  };

  const infoRow = (label: string, val: string) => (
    <div className="rule-info-row">
      <span className="info-label">{label}</span>
      <span className="info-value">{val}</span>
    </div>
  );

  return (
    <Modal
      open={open}
      width={600}
      onClose={onClose}
      title="규칙 수정"
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            취소
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            저장
          </button>
        </>
      }
    >
      <div className="rule-info-box">
        {infoRow('매체', MEDIA_MAP[rule.media].label)}
        {infoRow('항목', ITEM_LABEL[rule.itemType])}
        {infoRow('캠페인', rule.campaign)}
        {infoRow('광고그룹', rule.adgroup)}
        {infoRow('광고', rule.ad)}
        {infoRow('생성일시', rule.createdAt)}
      </div>

      <div className="form-group">
        <label className="form-label">규칙 유형</label>
        <input className="input" value={RULE_LABEL[rule.ruleType]} readOnly disabled />
      </div>

      {rule.ruleType === 'toggle' && (
        <div className="form-group">
          <label className="form-label">동작</label>
          <div className="radio-row">
            <label>
              <input type="radio" name="editToggle" checked={toggleAction === 'on'} onChange={() => setToggleAction('on')} /> 광고 켜기
            </label>
            <label>
              <input type="radio" name="editToggle" checked={toggleAction === 'off'} onChange={() => setToggleAction('off')} /> 광고 끄기
            </label>
          </div>
        </div>
      )}

      {(rule.ruleType === 'bid' || rule.ruleType === 'budget') && (
        <>
          <div className="form-group">
            <label className="form-label">변경 방식</label>
            <select className="select" value={changeType} onChange={(e) => setChangeType(e.target.value as ChangeType)}>
              {CHANGE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">
              변경값<span className="required">*</span>
            </label>
            <input
              type="number"
              className="input"
              min={0}
              value={changeVal}
              onChange={(e) => setChangeVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
            />
          </div>
          <ChangePreview
            label={rule.ruleType === 'bid' ? '변경 전/후 입찰가 미리보기' : '변경 전/후 예산 미리보기'}
            rows={[{ name: rule.ruleType === 'bid' ? rule.campaign : rule.campaign, before: rule.ruleType === 'bid' ? rule.currentBid : rule.currentBudget }]}
            changeType={changeType}
            changeVal={changeVal}
          />
        </>
      )}

      <TimeSettingFieldset
        days={days}
        timeFrom={timeFrom}
        timeTo={timeTo}
        allDay={allDay}
        onChangeDays={setDays}
        onChangeTimeFrom={setTimeFrom}
        onChangeTimeTo={setTimeTo}
        onChangeAllDay={setAllDay}
      />
    </Modal>
  );
}
