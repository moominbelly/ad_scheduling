'use strict';

/* ===================== 상수 ===================== */
const MEDIA = {
  NAVER:  { label:'NAVER',  icon:'fa-solid fa-n',        color:'var(--success)' },
  KAKAO:  { label:'KAKAO',  icon:'fa-solid fa-comment',  color:'var(--warning)' },
  GOOGLE: { label:'GOOGLE', icon:'fa-brands fa-google',  color:'var(--info)'    },
  META:   { label:'META',   icon:'fa-brands fa-meta',    color:'var(--primary)' },
};

const CONTROL_LABELS = {
  ON_OFF: 'ON/OFF',
  BUDGET: '예산변경',
  BID:    '입찰가변경',
};

const STATUS_LABELS = {
  ENABLED: '활성',
  PAUSED:  '비활성',
};

/* 메모리 상의 스케줄 데이터 (백엔드 연동 전까지 보관) */
let schedules = [];

/* ===================== 모달 제어 ===================== */
function openModal(id){
  const modal = document.getElementById(id);
  const dim = document.getElementById('dim-' + id.replace('modal-', ''));
  if (modal) modal.classList.add('active');
  if (dim) dim.classList.add('active');
}

function closeModal(id){
  const modal = document.getElementById(id);
  const dim = document.getElementById('dim-' + id.replace('modal-', ''));
  if (modal) modal.classList.remove('active');
  if (dim) dim.classList.remove('active');
}

/* ===================== 등록 폼 ===================== */
function resetRegisterForm(){
  document.getElementById('reg-media').value = 'NAVER';
  document.getElementById('reg-campaign-id').value = '';
  document.getElementById('reg-adgroup-id').value = '';
  document.getElementById('reg-run-at').value = '';
  document.querySelectorAll('input[name=reg-control]').forEach(cb => { cb.checked = false; });
  document.getElementById('btn-register').disabled = true;
}

function validateRegisterForm(){
  const campaignId = document.getElementById('reg-campaign-id');
  const ok = campaignId.value.trim() !== '' &&
             document.querySelectorAll('input[name=reg-control]:checked').length >= 1;
  document.getElementById('btn-register').disabled = !ok;
}

function submitRegister(){
  const controlItems = Array.from(
    document.querySelectorAll('input[name=reg-control]:checked')
  ).map(cb => cb.value);

  const payload = {
    media:        document.getElementById('reg-media').value,
    campaignId:   document.getElementById('reg-campaign-id').value.trim(),
    adGroupId:    document.getElementById('reg-adgroup-id').value.trim(),
    controlItems: controlItems,
    runAt:        document.getElementById('reg-run-at').value || null,
  };

  // 가드: 유효성 미충족 시 차단
  if (payload.campaignId === '' || payload.controlItems.length < 1) {
    return;
  }

  // TODO: 스케줄 등록 - POST /api/schedules
  // 백엔드 연동 전까지 메모리에 추가하여 화면 반영
  schedules.push({
    scheduleId:   'tmp-' + Date.now(),
    media:        payload.media,
    campaignId:   payload.campaignId,
    adGroupId:    payload.adGroupId,
    controlItems: payload.controlItems,
    runAt:        payload.runAt,
    status:       'ENABLED',
  });

  closeModal('modal-register');
  resetRegisterForm();
  applyFilters();
}

/* ===================== 필터 / 렌더링 ===================== */
function applyFilters(){
  const mediaFilter = Array.from(
    document.querySelectorAll('input[name=filter-media]:checked')
  ).map(cb => cb.value);
  const statusFilter = document.getElementById('filter-status').value;

  // TODO: 스케줄 목록 조회 - GET /api/schedules?platform={platform}&status={status}
  let rows = schedules.slice();
  if (mediaFilter.length > 0) {
    rows = rows.filter(r => mediaFilter.includes(r.media));
  }
  if (statusFilter !== '') {
    rows = rows.filter(r => r.status === statusFilter);
  }

  renderTable(rows);
}

function renderTable(rows){
  const tbody = document.getElementById('schedule-tbody');
  tbody.replaceChildren();

  if (!rows || rows.length === 0) {
    const tr = document.createElement('tr');
    tr.className = 'empty-row';
    const td = document.createElement('td');
    td.colSpan = 7;
    td.style.textAlign = 'center';
    td.textContent = '등록된 스케줄이 없습니다.';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  rows.forEach(row => {
    const tr = document.createElement('tr');

    // 매체
    const tdMedia = document.createElement('td');
    tdMedia.appendChild(renderMediaTag(row.media));
    tr.appendChild(tdMedia);

    // 캠페인 ID
    const tdCamp = document.createElement('td');
    tdCamp.textContent = row.campaignId || '-';
    tr.appendChild(tdCamp);

    // 광고그룹 ID
    const tdAdg = document.createElement('td');
    tdAdg.textContent = row.adGroupId || '-';
    tr.appendChild(tdAdg);

    // 제어 항목
    const tdCtrl = document.createElement('td');
    (row.controlItems || []).forEach(item => {
      const tag = document.createElement('span');
      tag.className = 'tag-item';
      tag.textContent = CONTROL_LABELS[item] || item;
      tdCtrl.appendChild(tag);
    });
    tr.appendChild(tdCtrl);

    // 실행 시간
    const tdRun = document.createElement('td');
    tdRun.textContent = row.runAt ? formatDateTime(row.runAt) : '-';
    tr.appendChild(tdRun);

    // 상태
    const tdStatus = document.createElement('td');
    tdStatus.appendChild(renderStatusBadge(row.status));
    tr.appendChild(tdStatus);

    // ON/OFF 토글
    const tdToggle = document.createElement('td');
    const label = document.createElement('label');
    label.className = 'toggle-switch';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.dataset.scheduleId = row.scheduleId;
    input.checked = row.status === 'ENABLED';
    input.addEventListener('change', function(){
      onToggleStatus(row.scheduleId, this.checked);
    });
    const slider = document.createElement('span');
    slider.className = 'toggle-slider';
    label.appendChild(input);
    label.appendChild(slider);
    tdToggle.appendChild(label);
    tr.appendChild(tdToggle);

    tbody.appendChild(tr);
  });
}

function renderMediaTag(media){
  const meta = MEDIA[media];
  const tag = document.createElement('span');
  tag.className = 'tag-item';

  const icon = document.createElement('i');
  if (meta) {
    meta.icon.split(' ').forEach(c => icon.classList.add(c));
    icon.style.color = meta.color;
  }
  tag.appendChild(icon);

  const span = document.createElement('span');
  span.textContent = meta ? meta.label : media;
  tag.appendChild(span);

  return tag;
}

function renderStatusBadge(status){
  const tag = document.createElement('span');
  tag.className = 'tag-item ' + (status === 'ENABLED' ? 'tag-status-enabled' : 'tag-status-paused');
  tag.textContent = STATUS_LABELS[status] || status;
  return tag;
}

/* ===================== ON/OFF 토글 ===================== */
function onToggleStatus(scheduleId, checked){
  const input = document.querySelector(
    `input[data-schedule-id="${scheduleId}"]`
  );

  // TODO: ON/OFF 토글 - PATCH /api/schedules/{scheduleId}/status
  // 성공 가정 시 메모리 상태 동기화. 실패하면 input.checked = !checked 로 롤백.
  const target = schedules.find(s => s.scheduleId === scheduleId);
  if (target) {
    target.status = checked ? 'ENABLED' : 'PAUSED';
  }

  // 실패 롤백 예시 (백엔드 연동 시 catch 블록에서 사용):
  // if (input) input.checked = !checked;
}

/* ===================== 유틸 ===================== */
function preventEnterSubmit(e){
  if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
    e.preventDefault();
  }
}

function formatDateTime(iso){
  if (!iso) return '-';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ` +
         `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/* ===================== 초기화 ===================== */
document.addEventListener('DOMContentLoaded', function(){
  // 1. 필터 change 바인딩
  document.querySelectorAll('input[name=filter-media]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });
  document.getElementById('filter-status').addEventListener('change', applyFilters);

  // 2. 등록 모달 오픈/닫기 바인딩
  document.getElementById('btn-open-register').addEventListener('click', function(){
    resetRegisterForm();
    openModal('modal-register');
  });
  document.getElementById('btn-register-cancel').addEventListener('click', function(){
    closeModal('modal-register');
  });
  document.getElementById('btn-register-x').addEventListener('click', function(){
    closeModal('modal-register');
  });

  // 3. dim 클릭 닫기 (타깃이 dim 자신일 때만)
  document.getElementById('dim-register').addEventListener('click', function(e){
    if (e.target === this) closeModal('modal-register');
  });

  // 4. 유효성 이벤트 바인딩
  document.getElementById('reg-campaign-id').addEventListener('input', validateRegisterForm);
  document.querySelectorAll('input[name=reg-control]').forEach(cb => {
    cb.addEventListener('change', validateRegisterForm);
  });

  // 5. 등록 버튼 click
  document.getElementById('btn-register').addEventListener('click', submitRegister);

  // 6. Enter 차단
  document.addEventListener('keydown', preventEnterSubmit);

  // 7. 초기 렌더 (빈 상태)
  applyFilters();
});
