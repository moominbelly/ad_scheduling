package com.adscheduler.event;

import com.adscheduler.event.model.AdStatusChangedEvent;
import com.adscheduler.event.model.BidUpdatedEvent;
import com.adscheduler.event.model.BudgetUpdatedEvent;

/**
 * 광고 스케줄 도메인 이벤트 퍼블리셔.
 *
 * <p>광고 제어(상태/예산/입찰가) 처리 후 발생한 도메인 이벤트를 비동기 이벤트 스트림으로
 * 발행한다. 호출 측은 본 인터페이스에만 의존하여 메시징 기술(Kafka)에 결합되지 않는다.</p>
 *
 * <p>DESIGN NOTE: 인터페이스만 정의하고 구현체는 작성하지 않는다.
 * Phase 2에서 Spring Kafka(KafkaTemplate) 기반 구현체를 제공한다.
 * 토픽명/파티션 키 전략은 구현체에서 결정하며, Kafka 브로커 주소/SASL 자격증명 등은
 * 외부 설정(application.yml + 환경변수/시크릿 매니저)으로 주입하고 하드코딩하지 않는다.</p>
 */
public interface AdScheduleEventPublisher {

    /**
     * 광고 상태 변경 이벤트를 발행한다.
     *
     * @param event 상태 변경 이벤트
     */
    void publishAdStatusChanged(AdStatusChangedEvent event);

    /**
     * 예산 변경 이벤트를 발행한다.
     *
     * @param event 예산 변경 이벤트
     */
    void publishBudgetUpdated(BudgetUpdatedEvent event);

    /**
     * 입찰가 변경 이벤트를 발행한다.
     *
     * @param event 입찰가 변경 이벤트
     */
    void publishBidUpdated(BidUpdatedEvent event);
}
