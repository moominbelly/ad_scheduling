package com.adscheduler.event.model;

import java.time.LocalDateTime;

import com.adscheduler.adapter.model.BudgetRequest.BudgetType;
import com.adscheduler.event.AdScheduleEvent;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * 광고 예산 변경 도메인 이벤트.
 *
 * <p>DESIGN NOTE: 예산 타입은 모델 중복을 피하기 위해
 * {@link com.adscheduler.adapter.model.BudgetRequest.BudgetType}을 재사용한다.</p>
 */
@Data
@Builder
@AllArgsConstructor
public class BudgetUpdatedEvent implements AdScheduleEvent {

    /** 매체 식별자 */
    private String platformType;

    /** 매체 광고 식별자 */
    private String adId;

    /** 변경된 예산 금액 (통화 최소 단위) */
    private long amount;

    /** 예산 타입 (DAILY / TOTAL) */
    private BudgetType budgetType;

    /** 이벤트 발생 시각 */
    private LocalDateTime occurredAt;
}
