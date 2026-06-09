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
 * 네이버 광고 매체 어댑터.
 *
 * <p>DESIGN NOTE: 매체 API 인증 토큰은 {@link TokenRepository}를 통해 조회한다.
 * 생성자 주입(@RequiredArgsConstructor)으로 의존성을 받아 테스트 시 모킹이 용이하도록 한다.
 * 실제 호출 로직은 Backend Engineer 단계에서 구현한다.</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class NaverAdAdapter implements AdPlatformAdapter {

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
