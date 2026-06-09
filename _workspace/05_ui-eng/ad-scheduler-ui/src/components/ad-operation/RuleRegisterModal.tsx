import { useState } from 'react';
import type { AdItem, OperationTab } from '../../types/ad';
import type { ChangeType, DayCode, ItemType, RuleRegisterPayload, RuleType, ToggleAction } from '../../types/rule';
import { MEDIA_MAP } from '../../types/common';
import { MEDIA_CAPABILITY } from '../../data/dummyData';
import Modal from '../common/Modal';
import TimeSettingFieldset from '../common/TimeSettingFieldset';
import ChangePreview from '../common/ChangePreview';

interface RuleRegisterModalProps {
  open: boolean;
  onClose: () => void;
  selectedItems: AdItem[];
  tab: OperationTab;
  onSave: (payload: RuleRegisterPayload) => void;
}

const CHANGE_OPTIONS: { value: ChangeType; label: string }[] = [
  { value: 'fixed', label: '고정값으로 변경' },
  { value: 'increase_amount', label: '금액 증가' },
  { value: 'decrease_amount', label: '금액 감소' },
  { value: 'increase_pct', label: '비율 증가 (%)' },
  { value: 'decrease_pct', label: '비율 감소 (%)' },
];

function itemName(it: AdItem, tab: OperationTab): string {
  if (tab === 'ad') return it.adName ?? it.campaignName;
  if (tab === 'adgroup') return it.adGroupName ?? it.campaignName;
  return it.campaignName;
}

export default function RuleRegisterModal({ open, onClose, selectedItems, tab, onSave }: RuleRegisterModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [ruleType, setRuleType] = useState<RuleType | ''>('');
  const [toggleAction, setToggleAction] = useState<ToggleAction>('on');
  const [bidChangeType, setBidChangeType] = useState<ChangeType>('fixed');
  const [bidChangeValue, setBidChangeValue] = useState('');
  const [budgetChangeType, setBudgetChangeType] = useState<ChangeType>('fixed');
  const [budgetChangeValue, setBudgetChangeValue] = useState('');
  const [days, setDays] = useState<DayCode[]>([]);
  const [timeFrom, setTimeFrom] = useState('00');
  const [timeTo, setTimeTo] = useState('23');
  const [allDay, setAllDay] = useState(false);

  const reset = () => {
    setStep(1);
    setRuleType('');
    setToggleAction('on');
    setBidChangeType('fixed');
    setBidChangeValue('');
    setBudgetChangeType('fixed');
    setBudgetChangeValue('');
    setDays([]);
    setTimeFrom('00');
    setTimeTo('23');
    setAllDay(false);
  };
  const close = () => {
    reset();
    onClose();
  };

  const handleSave = () => {
    if (!ruleType) {
      alert('규칙 유형을 선택하세요.');
      return;
    }
    const payload: RuleRegisterPayload = {
      ruleType,
      days,
      timeFrom,
      timeTo,
      targetIds: selectedItems.map((it) => it.id),
      tab: tab as ItemType,
    };
    if (ruleType === 'toggle') payload.toggleAction = toggleAction;
    if (ruleType === 'bid') {
      payload.changeType = bidChangeType;
      payload.changeVal = bidChangeValue === '' ? undefined : Number(bidChangeValue);
    }
    if (ruleType === 'budget') {
      payload.changeType = budgetChangeType;
      payload.changeVal = budgetChangeValue === '' ? undefined : Number(budgetChangeValue);
    }
    // TODO(Phase2): adSchedulerApi.createRule(payload)
    onSave(payload);
    close();
  };

  const stepIndicator = (
    <div className="step-indicator">
      <span className={`step-dot ${step === 1 ? 'active' : 'done'}`}>1</span>
      <span className="step-line" />
      <span className={`step-dot ${step === 2 ? 'active' : ''}`}>2</span>
    </div>
  );

  const footer =
    step === 1 ? (
      <>
        <button type="button" className="btn btn-secondary" onClick={close}>
          취소
        </button>
        <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
          다음
        </button>
      </>
    ) : (
      <>
        <button type="button" className="btn btn-secondary" onClick={close}>
          취소
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
          이전
        </button>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          저장
        </button>
      </>
    );

  return (
    <Modal open={open} width={600} onClose={close} title="규칙 등록" headerExtra={stepIndicator} footer={footer}>
      {step === 1 && (
        <div>
          <p className="step-desc">선택한 항목에 적용 가능한 규칙 유형을 확인하세요.</p>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>매체</th>
                  <th>항목명</th>
                  <th style={{ width: 90, textAlign: 'center' }}>상태변경</th>
                  <th style={{ width: 90, textAlign: 'center' }}>입찰가 변경</th>
                  <th style={{ width: 90, textAlign: 'center' }}>예산변경</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.map((it) => {
                  const cap = MEDIA_CAPABILITY[it.media];
                  const mark = (ok: boolean) => <span className={ok ? 'cap-o' : 'cap-x'}>{ok ? 'O' : 'X'}</span>;
                  return (
                    <tr key={it.id}>
                      <td>{MEDIA_MAP[it.media].label}</td>
                      <td>{itemName(it, tab)}</td>
                      <td className="text-center">{mark(cap.status)}</td>
                      <td className="text-center">{mark(cap.bid)}</td>
                      <td className="text-center">{mark(cap.budget)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="step-notice">
            <i className="fas fa-info-circle" /> 매체 API 지원 여부에 따라 적용 가능한 규칙이 결정됩니다.
          </p>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="form-group">
            <label className="form-label">
              규칙 유형<span className="required">*</span>
            </label>
            <select className="select" value={ruleType} onChange={(e) => setRuleType(e.target.value as RuleType | '')}>
              <option value="">선택하세요</option>
              <option value="toggle">광고 켜기/끄기 설정</option>
              <option value="bid">입찰가 변경 설정</option>
              <option value="budget">예산 변경 설정</option>
            </select>
          </div>

          {ruleType === 'toggle' && (
            <div className="form-group">
              <label className="form-label">동작</label>
              <div className="radio-row">
                <label>
                  <input
                    type="radio"
                    name="toggleAction"
                    value="on"
                    checked={toggleAction === 'on'}
                    onChange={() => setToggleAction('on')}
                  />{' '}
                  광고 켜기
                </label>
                <label>
                  <input
                    type="radio"
                    name="toggleAction"
                    value="off"
                    checked={toggleAction === 'off'}
                    onChange={() => setToggleAction('off')}
                  />{' '}
                  광고 끄기
                </label>
              </div>
            </div>
          )}

          {ruleType === 'bid' && (
            <>
              <div className="form-group">
                <label className="form-label">변경 방식</label>
                <select className="select" value={bidChangeType} onChange={(e) => setBidChangeType(e.target.value as ChangeType)}>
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
                  placeholder="값 입력"
                  min={0}
                  value={bidChangeValue}
                  onChange={(e) => setBidChangeValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
                />
              </div>
              <ChangePreview
                label="변경 전/후 입찰가 미리보기"
                rows={selectedItems.map((it) => ({ name: itemName(it, tab), before: it.bidPrice }))}
                changeType={bidChangeType}
                changeVal={bidChangeValue}
              />
            </>
          )}

          {ruleType === 'budget' && (
            <>
              <div className="form-group">
                <label className="form-label">변경 방식</label>
                <select className="select" value={budgetChangeType} onChange={(e) => setBudgetChangeType(e.target.value as ChangeType)}>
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
                  placeholder="값 입력"
                  min={0}
                  value={budgetChangeValue}
                  onChange={(e) => setBudgetChangeValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
                />
              </div>
              <ChangePreview
                label="변경 전/후 예산 미리보기"
                rows={selectedItems.map((it) => ({ name: itemName(it, tab), before: it.budget }))}
                changeType={budgetChangeType}
                changeVal={budgetChangeValue}
              />
            </>
          )}

          {ruleType && (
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
          )}
        </div>
      )}
    </Modal>
  );
}
