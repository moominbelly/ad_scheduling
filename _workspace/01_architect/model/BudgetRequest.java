package com.adscheduler.adapter.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * 예산 변경 요청 모델.
 *
 * <p>DESIGN NOTE: 금액은 통화 최소 단위(KRW의 원 등) 정수 표현을 가정하여
 * {@code long}으로 정의한다. 부동소수점 오차를 피하기 위해 double을 사용하지 않는다.
 * 통화 코드는 Phase 2 매체 연동 시 필요하면 확장한다.</p>
 */
@Data
@Builder
@AllArgsConstructor
public class BudgetRequest {

    /** 예산 금액 (통화 최소 단위, 음수 불가) */
    private long amount;

    /** 예산 타입 (일/총) */
    private BudgetType budgetType;

    /**
     * 예산 적용 단위.
     */
    public enum BudgetType {
        /** 일 예산 */
        DAILY,

        /** 총 예산 */
        TOTAL
    }
}
