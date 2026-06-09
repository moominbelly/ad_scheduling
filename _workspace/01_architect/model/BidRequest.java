package com.adscheduler.adapter.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * 입찰가 변경 요청 모델.
 *
 * <p>DESIGN NOTE: 입찰가 역시 통화 최소 단위 정수 표현으로 {@code long}을 사용한다.
 * 입찰 타입은 과금 방식(CPC/CPM/CPA)을 의미하며 매체별 지원 여부는 구현체에서 검증한다.</p>
 */
@Data
@Builder
@AllArgsConstructor
public class BidRequest {

    /** 입찰가 (통화 최소 단위, 음수 불가) */
    private long bidAmount;

    /** 입찰 타입 (과금 방식) */
    private BidType bidType;

    /**
     * 입찰(과금) 방식.
     */
    public enum BidType {
        /** 클릭당 과금 (Cost Per Click) */
        CPC,

        /** 노출 1,000회당 과금 (Cost Per Mille) */
        CPM,

        /** 전환당 과금 (Cost Per Action) */
        CPA
    }
}
