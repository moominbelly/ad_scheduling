package com.adscheduler.event.model;

import java.time.LocalDateTime;

import com.adscheduler.adapter.model.AdStatus;
import com.adscheduler.event.AdScheduleEvent;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * 광고 ON/OFF 상태 변경 도메인 이벤트.
 *
 * <p>DESIGN NOTE: {@link AdScheduleEvent}를 구현하여 공통 필드(platformType/adId/occurredAt)를
 * 일관된 getter로 노출한다. Lombok {@code @Data}가 생성하는 getter가 인터페이스 메서드를 만족한다.</p>
 */
@Data
@Builder
@AllArgsConstructor
public class AdStatusChangedEvent implements AdScheduleEvent {

    /** 매체 식별자 */
    private String platformType;

    /** 매체 광고 식별자 */
    private String adId;

    /** 변경된 광고 상태 */
    private AdStatus status;

    /** 이벤트 발생 시각 */
    private LocalDateTime occurredAt;
}
