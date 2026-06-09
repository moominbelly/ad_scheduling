import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AdOperationPage from './pages/AdOperationPage';
import RuleManagementPage from './pages/RuleManagementPage';
import { AdvertiserProvider } from './hooks/useAdvertiser';

export default function App() {
  return (
    <AdvertiserProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/ad-operation" element={<AdOperationPage />} />
          <Route path="/rule-management" element={<RuleManagementPage />} />
          <Route path="*" element={<Navigate to="/ad-operation" replace />} />
        </Route>
      </Routes>
    </AdvertiserProvider>
  );
}
