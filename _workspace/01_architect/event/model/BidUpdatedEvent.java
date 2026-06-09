package com.adscheduler.event.model;

import java.time.LocalDateTime;

import com.adscheduler.adapter.model.BidRequest.BidType;
import com.adscheduler.event.AdScheduleEvent;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * 광고 입찰가 변경 도메인 이벤트.
 *
 * <p>DESIGN NOTE: 입찰 타입은 모델 중복을 피하기 위해
 * {@link com.adscheduler.adapter.model.BidRequest.BidType}을 재사용한다.</p>
 */
@Data
@Builder
@AllArgsConstructor
public class BidUpdatedEvent implements AdScheduleEvent {

    /** 매체 식별자 */
    private String platformType;

    /** 매체 광고 식별자 */
    private String adId;

    /** 변경된 입찰가 (통화 최소 단위) */
    private long bidAmount;

    /** 입찰 타입 (CPC / CPM / CPA) */
    private BidType bidType;

    /** 이벤트 발생 시각 */
    private LocalDateTime occurredAt;
}
