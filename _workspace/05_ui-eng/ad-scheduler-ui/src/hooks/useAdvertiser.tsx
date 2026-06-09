import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Advertiser } from '../types/common';
import { ADVERTISERS } from '../data/dummyData';

interface AdvertiserContextValue {
  advertisers: Advertiser[];
  selectedId: number | null;
  setSelectedId: (id: number | null) => void;
}

const AdvertiserContext = createContext<AdvertiserContextValue | null>(null);

// 선택된 광고주를 GNB/두 페이지가 공유. 기본 첫 광고주 자동선택.
export function AdvertiserProvider({ children }: { children: ReactNode }) {
  const [advertisers] = useState<Advertiser[]>(ADVERTISERS);
  const [selectedId, setSelectedId] = useState<number | null>(ADVERTISERS[0]?.id ?? null);
  return (
    <AdvertiserContext.Provider value={{ advertisers, selectedId, setSelectedId }}>
      {children}
    </AdvertiserContext.Provider>
  );
}

export function useAdvertiser(): AdvertiserContextValue {
  const ctx = useContext(AdvertiserContext);
  if (!ctx) throw new Error('useAdvertiser must be used within AdvertiserProvider');
  return ctx;
}
