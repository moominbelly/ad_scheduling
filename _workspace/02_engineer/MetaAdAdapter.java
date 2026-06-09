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
 * 메타 광고(Meta / Facebook Graph API) 매체 어댑터 (Phase 1 stub).
 *
 * <p>입력 검증 → 토큰 조회 → API 호출(TODO) 구조만 완성한다.
 * 실제 HTTP 호출은 Phase 2에서 구현하며, 토큰값은 절대 로그에 출력하지 않는다.</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class MetaAdAdapter implements AdPlatformAdapter {

    private static final String PLATFORM_TYPE = "META";
    private static final String BASE_ENDPOINT = "https://graph.facebook.com";

    private final TokenRepository tokenRepository;

    @Override
    public AdResult setAdStatus(String adId, AdStatus status) {
        // 1. 입력값 검증
        if (adId == null || adId.isBlank()) {
            throw new IllegalArgumentException("adId는 필수입니다.");
        }
        if (status == null) {
            throw new IllegalArgumentException("status는 필수입니다.");
        }
        // 2. 토큰 조회
        String token = tokenRepository.getToken(PLATFORM_TYPE);
        if (token == null) {
            return AdResult.failure("토큰을 가져올 수 없습니다.");
        }
        // 3. API 호출 (TODO)
        try {
            // TODO: 메타(페이스북) 광고 API 호출
            // Endpoint: https://graph.facebook.com
            // Method: POST /v19.0/{adId}  (field: status)
            // Header: Authorization: Bearer {token}  ← 실제 구현 시 추가
            log.info("Meta setAdStatus - adId: {}, status: {}", adId, status);
            // 토큰값은 절대 로그에 출력하지 않는다
            return AdResult.success();
        } catch (Exception e) {
            log.error("Meta setAdStatus 실패 - adId: {}", adId, e);
            return AdResult.failure(e.getMessage());
        }
    }

    @Override
    public AdResult updateBudget(String adId, BudgetRequest request) {
        // 1. 입력값 검증
        if (adId == null || adId.isBlank()) {
            throw new IllegalArgumentException("adId는 필수입니다.");
        }
        if (request == null) {
            throw new IllegalArgumentException("request는 필수입니다.");
        }
        // 2. 토큰 조회
        String token = tokenRepository.getToken(PLATFORM_TYPE);
        if (token == null) {
            return AdResult.failure("토큰을 가져올 수 없습니다.");
        }
        // 3. API 호출 (TODO)
        try {
            // TODO: 메타(페이스북) 광고 API 호출
            // Endpoint: https://graph.facebook.com
            // Method: POST /v19.0/{adId}  (field: daily_budget / lifetime_budget)
            // Header: Authorization: Bearer {token}  ← 실제 구현 시 추가
            log.info("Meta updateBudget - adId: {}, amount: {}, budgetType: {}",
                    adId, request.getAmount(), request.getBudgetType());
            return AdResult.success();
        } catch (Exception e) {
            log.error("Meta updateBudget 실패 - adId: {}", adId, e);
            return AdResult.failure(e.getMessage());
        }
    }

    @Override
    public AdResult updateBid(String adId, BidRequest request) {
        // 1. 입력값 검증
        if (adId == null || adId.isBlank()) {
            throw new IllegalArgumentException("adId는 필수입니다.");
        }
        if (request == null) {
            throw new IllegalArgumentException("request는 필수입니다.");
        }
        // 2. 토큰 조회
        String token = tokenRepository.getToken(PLATFORM_TYPE);
        if (token == null) {
            return AdResult.failure("토큰을 가져올 수 없습니다.");
        }
        // 3. API 호출 (TODO)
        try {
            // TODO: 메타(페이스북) 광고 API 호출
            // Endpoint: https://graph.facebook.com
            // Method: POST /v19.0/{adId}  (field: bid_amount)
            // Header: Authorization: Bearer {token}  ← 실제 구현 시 추가
            log.info("Meta updateBid - adId: {}, bidAmount: {}, bidType: {}",
                    adId, request.getBidAmount(), request.getBidType());
            return AdResult.success();
        } catch (Exception e) {
            log.error("Meta updateBid 실패 - adId: {}", adId, e);
            return AdResult.failure(e.getMessage());
        }
    }
}
