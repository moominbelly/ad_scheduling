import type { DayCode } from '../../types/rule';
import { DAY_LABEL, DAY_ORDER } from '../../data/dummyData';

interface TimeSettingFieldsetProps {
  days: DayCode[];
  timeFrom: string;
  timeTo: string;
  allDay: boolean;
  onChangeDays: (days: DayCode[]) => void;
  onChangeTimeFrom: (v: string) => void;
  onChangeTimeTo: (v: string) => void;
  onChangeAllDay: (v: boolean) => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const WEEKDAYS: DayCode[] = ['mon', 'tue', 'wed', 'thu', 'fri'];

// 규칙등록/수정 공통 시간 설정 fieldset
export default function TimeSettingFieldset({
  days,
  timeFrom,
  timeTo,
  allDay,
  onChangeDays,
  onChangeTimeFrom,
  onChangeTimeTo,
  onChangeAllDay,
}: TimeSettingFieldsetProps) {
  const toggleDay = (d: DayCode) => {
    onChangeDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d]);
  };

  const handleAllDay = (checked: boolean) => {
    onChangeAllDay(checked);
    if (checked) {
      onChangeTimeFrom('00');
      onChangeTimeTo('23');
    }
  };

  return (
    <fieldset className="time-setting-box">
      <legend>시간 설정</legend>
      <div className="form-group">
        <label className="form-label">적용 요일</label>
        <div className="day-check-group">
          {DAY_ORDER.map((d) => (
            <label key={d}>
              <input type="checkbox" checked={days.includes(d)} onChange={() => toggleDay(d)} /> {DAY_LABEL[d]}
            </label>
          ))}
          <button type="button" className="btn btn-sm btn-secondary" onClick={() => onChangeDays([...WEEKDAYS])}>
            평일
          </button>
          <button type="button" className="btn btn-sm btn-secondary" onClick={() => onChangeDays([...DAY_ORDER])}>
            매일
          </button>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">적용 시간대</label>
        <div className="time-row">
          <select className="select" value={timeFrom} disabled={allDay} onChange={(e) => onChangeTimeFrom(e.target.value)}>
            {HOURS.map((h) => (
              <option key={h} value={h}>
                {h}:00
              </option>
            ))}
          </select>
          <span style={{ color: '#6c757d' }}>~</span>
          <select className="select" value={timeTo} disabled={allDay} onChange={(e) => onChangeTimeTo(e.target.value)}>
            {HOURS.map((h) => (
              <option key={h} value={h}>
                {h}:00
              </option>
            ))}
          </select>
          <label className="allday-label">
            <input type="checkbox" checked={allDay} onChange={(e) => handleAllDay(e.target.checked)} /> 종일
          </label>
        </div>
      </div>
    </fieldset>
  );
}
