package com.adscheduler.adapter;

import com.adscheduler.adapter.model.AdResult;
import com.adscheduler.adapter.model.AdStatus;
import com.adscheduler.adapter.model.BidRequest;
import com.adscheduler.adapter.model.BudgetRequest;

/**
 * 광고 매체 공통 어댑터 인터페이스.
 *
 * <p>네이버 / 카카오 / 구글 / 메타 등 모든 광고 매체 구현체는 본 인터페이스를 구현하여
 * 동일한 계약(contract)으로 광고를 제어한다. 오케스트레이터/스케줄러는 구체 매체에
 * 의존하지 않고 이 인터페이스에만 의존한다(의존성 역전).</p>
 *
 * <p>DESIGN NOTE: 모든 제어 메서드는 부수효과(외부 API 호출) 성공/실패 여부를
 * 예외가 아닌 {@link AdResult}로 표현한다. 매체 API 호출 실패는 비즈니스 정상 흐름의
 * 일부이므로 호출자가 일관되게 처리할 수 있도록 반환값으로 통일한다.</p>
 */
public interface AdPlatformAdapter {

    /**
     * 광고 ON/OFF 상태를 변경한다.
     *
     * @param adId   대상 광고 식별자 (매체별 광고 ID)
     * @param status 변경할 상태 ({@link AdStatus#ENABLED} / {@link AdStatus#PAUSED})
     * @return 처리 결과
     */
    AdResult setAdStatus(String adId, AdStatus status);

    /**
     * 광고 예산을 변경한다.
     *
     * @param adId    대상 광고 식별자
     * @param request 예산 변경 요청 (금액 + 예산 타입)
     * @return 처리 결과
     */
    AdResult updateBudget(String adId, BudgetRequest request);

    /**
     * 광고 입찰가를 변경한다.
     *
     * @param adId    대상 광고 식별자
     * @param request 입찰가 변경 요청 (입찰가 + 입찰 타입)
     * @return 처리 결과
     */
    AdResult updateBid(String adId, BidRequest request);
}
