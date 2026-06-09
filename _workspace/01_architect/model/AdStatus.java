package com.adscheduler.adapter.model;

/**
 * 광고 ON/OFF 상태.
 *
 * <p>DESIGN NOTE: 매체별로 상태 코드 표현이 상이하나(예: 네이버 "ELIGIBLE",
 * 구글 "ENABLED/PAUSED"), 도메인 내부에서는 단순화된 ENABLED/PAUSED 두 값으로
 * 통일한다. 매체별 코드 매핑은 각 구현체(Backend Engineer 단계)에서 처리한다.</p>
 */
public enum AdStatus {

    /** 광고 노출 ON */
    ENABLED,

    /** 광고 노출 OFF (일시중지) */
    PAUSED
}
