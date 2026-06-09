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
 * 네이버 광고 매체 어댑터 (Phase 1 stub).
 *
 * <p>입력 검증 → 토큰 조회 → API 호출(TODO) 구조만 완성한다.
 * 실제 HTTP 호출은 Phase 2에서 구현하며, 토큰값은 절대 로그에 출력하지 않는다.</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class NaverAdAdapter implements AdPlatformAdapter {

    private static final String PLATFORM_TYPE = "NAVER";
    private static final String BASE_ENDPOINT = "https://api.naver.com/ncc";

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
            // TODO: 네이버 광고 API 호출
            // Endpoint: https://api.naver.com/ncc
            // Method: PUT /ncc/adGroups/{adId}/status
            // Header: Authorization: Bearer {token}  ← 실제 구현 시 추가
            log.info("Naver setAdStatus - adId: {}, status: {}", adId, status);
            // 토큰값은 절대 로그에 출력하지 않는다
            return AdResult.success();
        } catch (Exception e) {
            log.error("Naver setAdStatus 실패 - adId: {}", adId, e);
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
            // TODO: 네이버 예산 변경 API 호출
            // Endpoint: https://api.naver.com/ncc
            // Method: PUT /ncc/adGroups/{adId}/budget
            // Header: Authorization: Bearer {token}  ← 실제 구현 시 추가
            log.info("Naver updateBudget - adId: {}, amount: {}, budgetType: {}",
                    adId, request.getAmount(), request.getBudgetType());
            return AdResult.success();
        } catch (Exception e) {
            log.error("Naver updateBudget 실패 - adId: {}", adId, e);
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
            // TODO: 네이버 입찰가 변경 API 호출
            // Endpoint: https://api.naver.com/ncc
            // Method: PUT /ncc/adGroups/{adId}/bid
            // Header: Authorization: Bearer {token}  ← 실제 구현 시 추가
            log.info("Naver updateBid - adId: {}, bidAmount: {}, bidType: {}",
                    adId, request.getBidAmount(), request.getBidType());
            return AdResult.success();
        } catch (Exception e) {
            log.error("Naver updateBid 실패 - adId: {}", adId, e);
            return AdResult.failure(e.getMessage());
        }
    }
}
