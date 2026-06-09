import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import GNB from './GNB';
import Sidebar from './Sidebar';
import { useAdvertiser } from '../../hooks/useAdvertiser';

export default function Layout() {
  const { advertisers, selectedId, setSelectedId } = useAdvertiser();
  const [manualCollapsed, setManualCollapsed] = useState(false);
  const [autoCollapsed, setAutoCollapsed] = useState(false);

  // 1280px 이하에서 사이드바 자동 collapsed
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1280px)');
    const apply = () => setAutoCollapsed(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const collapsed = autoCollapsed || manualCollapsed;

  return (
    <div>
      <GNB
        advertisers={advertisers}
        selectedAdvertiserId={selectedId}
        onChangeAdvertiser={setSelectedId}
        userName="관리자"
        onLogout={() => alert('로그아웃 (Phase 1 더미)')}
      />
      <div className="container">
        <Sidebar collapsed={collapsed} onToggle={() => setManualCollapsed((v) => !v)} />
        <main className={`content ${collapsed ? 'expanded' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
