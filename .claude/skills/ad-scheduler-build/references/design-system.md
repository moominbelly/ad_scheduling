# 광고 스케줄러 디자인 시스템

## CSS 변수

```css
:root {
  --primary: #003459;
  --primary-hover: #00A8E8;
  --dark: #00171F;
  --success: #28a745;
  --danger: #dc3545;
  --warning: #ffc107;
  --info: #17a2b8;
}
```

## 레이아웃

| 영역 | 값 |
|------|-----|
| GNB height | 60px (position: fixed) |
| Sidebar width | 250px (position: fixed) |
| Content area | fluid (margin-left: 250px, margin-top: 60px) |

## 컴포넌트 클래스 목록

### 버튼
```html
<button class="btn btn-primary">등록</button>
<button class="btn btn-secondary">취소</button>
<button class="btn btn-success">승인</button>
<button class="btn btn-danger">삭제</button>
```

### 입력
```html
<input class="input" type="text" placeholder="캠페인 ID">
<select class="select">...</select>
<textarea class="textarea"></textarea>
<input class="checkbox" type="checkbox">
<input class="radio" type="radio">
```

### 모달
```html
<div class="modal-dim"></div>
<div class="modal" id="modal-register">
  <!-- 모달 내용 -->
</div>
```
- 열기: `classList.add('active')`
- 닫기: `classList.remove('active')`
- modal-dim과 modal 동시 처리

### 기타
```html
<div class="card">...</div>
<table class="table">...</table>
<span class="tag-item">네이버</span>
<div class="toggle-switch">
  <input type="checkbox" id="toggle-1">
  <label for="toggle-1"></label>
</div>
```

## 아이콘

Font Awesome 6.5.1
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
```

자주 쓰는 아이콘:
- 추가: `<i class="fa-solid fa-plus"></i>`
- 편집: `<i class="fa-solid fa-pen"></i>`
- 삭제: `<i class="fa-solid fa-trash"></i>`
- 검색: `<i class="fa-solid fa-magnifying-glass"></i>`
- 달력: `<i class="fa-solid fa-calendar"></i>`
- 매체: 네이버 `fa-n`, 카카오 `fa-comment`, 구글 `fa-google fab`, 메타 `fa-meta fab`

## 공통 JS 규칙

```javascript
// 1. form submit 금지
document.querySelectorAll('form').forEach(f => {
  f.addEventListener('submit', e => e.preventDefault());
});

// 2. Enter 키 방지 (textarea 제외)
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
    e.preventDefault();
  }
});

// 3. 멀티셀렉트 → 버튼 활성/비활성
function syncSubmitButton(checkboxSelector, buttonId) {
  const count = document.querySelectorAll(checkboxSelector + ':checked').length;
  document.getElementById(buttonId).disabled = count === 0;
}

// 4. 모달
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.querySelector('.modal-dim').classList.add('active');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.querySelector('.modal-dim').classList.remove('active');
}
```
