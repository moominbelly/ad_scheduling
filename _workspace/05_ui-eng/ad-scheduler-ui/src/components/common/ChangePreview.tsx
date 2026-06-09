import type { ChangeType } from '../../types/rule';
import { calcAfter, formatWon } from '../../data/dummyData';

interface PreviewRow {
  name: string;
  before: number | null;
}

interface ChangePreviewProps {
  label: string; // '변경 전/후 입찰가 미리보기' 등
  rows: PreviewRow[];
  changeType: ChangeType;
  changeVal: string; // 입력값(빈 문자열 가능)
}

// bid/budget 변경 전/후 미리보기 표 (규칙등록/수정 공통)
export default function ChangePreview({ label, rows, changeType, changeVal }: ChangePreviewProps) {
  const num = changeVal === '' ? NaN : Number(changeVal);
  const hasInput = !Number.isNaN(num);

  return (
    <div className="budget-preview-box">
      <div className="budget-preview-header">
        <span>{label}</span>
      </div>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>항목명</th>
              <th style={{ width: 120, textAlign: 'right' }}>변경 전</th>
              <th style={{ width: 30, textAlign: 'center' }} />
              <th style={{ width: 120, textAlign: 'right' }}>변경 후</th>
            </tr>
          </thead>
          <tbody>
            {!hasInput || rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted" style={{ fontSize: 12 }}>
                  변경 방식과 값을 입력하면 미리보기가 표시됩니다
                </td>
              </tr>
            ) : (
              rows.map((r, i) => {
                const before = r.before ?? 0;
                const after = calcAfter(before, changeType, num);
                const dir = after == null ? '' : after > before ? 'up' : after < before ? 'down' : '';
                return (
                  <tr key={i}>
                    <td>{r.name}</td>
                    <td className="text-right">{formatWon(r.before)}</td>
                    <td className="budget-arrow">→</td>
                    <td className="text-right">
                      <span className={`budget-after ${dir}`}>{formatWon(after)}</span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
