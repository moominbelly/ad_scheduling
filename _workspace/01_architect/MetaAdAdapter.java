package com.adscheduler.adapter;

import org.springframework.stereotype.Component;

import com.adscheduler.adapter.model.AdResult;
import com.adscheduler.adapter.model.AdStatus;
import com.adscheduler.adapter.model.BidRequest;
import com.adscheduler.adapter.model.BudgetRequest;
import com.adscheduler.adapter.repository.TokenRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * 메타(Facebook/Instagram) 광고 매체 어댑터.
 *
 * <p>DESIGN NOTE: 인증 토큰은 {@link TokenRepository}로 조회하며, 실제 호출 로직은
 * Backend Engineer 단계에서 구현한다.</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class MetaAdAdapter implements AdPlatformAdapter {

    /** DESIGN NOTE: 매체별 인증 토큰 조회 (Phase 2 운영 DB 연동) */
    private final TokenRepository tokenRepository;

    @Override
    public AdResult setAdStatus(String adId, AdStatus status) {
        throw new UnsupportedOperationException("Backend Engineer가 구현 예정");
    }

    @Override
    public AdResult updateBudget(String adId, BudgetRequest request) {
        throw new UnsupportedOperationException("Backend Engineer가 구현 예정");
    }

    @Override
    public AdResult updateBid(String adId, BidRequest request) {
        throw new UnsupportedOperationException("Backend Engineer가 구현 예정");
    }
}
