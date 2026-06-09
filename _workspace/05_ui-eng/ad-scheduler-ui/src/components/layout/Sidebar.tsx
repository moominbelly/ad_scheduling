import { useState } from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface Category {
  key: string;
  icon: string;
  label: string;
  items: { label: string; to?: string }[];
}

const CATEGORIES: Category[] = [
  {
    key: 'user',
    icon: 'fas fa-user-cog',
    label: '사용자 설정',
    items: [
      { label: 'ADMIN 등록/수정' },
      { label: '팀 등록/수정' },
      { label: '팀 user 등록' },
      { label: '광고주 등록' },
      { label: 'API 연동' },
    ],
  },
  {
    key: 'fraud',
    icon: 'fas fa-shield-alt',
    label: '부정클릭 모니터링',
    items: [{ label: '부정클릭 모니터링' }, { label: '부정클릭 모니터링 설정' }],
  },
  {
    key: 'search',
    icon: 'fas fa-search',
    label: '검색광고 모니터링',
    items: [{ label: '키워드 광고 모니터링' }, { label: '브랜드 광고 모니터링' }, { label: '모니터링 설정' }],
  },
  {
    key: 'report',
    icon: 'fas fa-chart-bar',
    label: '통합 광고 리포트 시스템',
    items: [{ label: '리포트 설정' }],
  },
  {
    key: 'operation',
    icon: 'fas fa-cogs',
    label: '광고 운영 시스템',
    items: [
      { label: '광고 운영', to: '/ad-operation' },
      { label: '규칙 관리', to: '/rule-management' },
    ],
  },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  // '광고 운영 시스템' 카테고리 기본 open
  const [openKeys, setOpenKeys] = useState<Set<string>>(new Set(['operation']));

  const toggleCategory = (key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <button type="button" className="sidebar-toggle" title="사이드바 접기/펼치기" onClick={onToggle}>
        <i className={`fas ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`} />
      </button>
      <nav className="side-nav">
        <ul>
          {CATEGORIES.map((cat) => (
            <li key={cat.key} className={`nav-category ${openKeys.has(cat.key) ? 'open' : ''}`}>
              <a
                href="#"
                className="category-title"
                onClick={(e) => {
                  e.preventDefault();
                  toggleCategory(cat.key);
                }}
              >
                <i className={`${cat.icon} menu-icon`} />
                <span>{cat.label}</span>
                <i className="fas fa-chevron-down arrow-icon" />
              </a>
              <ul className="sub-menu">
                {cat.items.map((item) =>
                  item.to ? (
                    <li key={item.label}>
                      <NavLink to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                        {item.label}
                      </NavLink>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        {item.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </li>
          ))}
          <li>
            <a href="#" className="single-menu" onClick={(e) => e.preventDefault()}>
              <i className="fas fa-chart-line menu-icon" />
              <span>단독 메뉴</span>
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
