package com.adscheduler.event;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * AdScheduleEventPublisher 단위 테스트 (Phase 2 stub).
 *
 * <p>Kafka 기반 이벤트 발행 구현체 작성 후 활성화한다.</p>
 */
@ExtendWith(MockitoExtension.class)
class AdScheduleEventPublisherTest {

    @Mock
    private AdScheduleEventPublisher publisher;

    @Test
    @Disabled("Phase 2 Kafka 구현체 작성 후 활성화")
    @DisplayName("publishAdStatusChanged - Kafka 토픽으로 이벤트를 전송한다")
    void publishAdStatusChanged_shouldSendToKafkaTopic() {
    }

    @Test
    @Disabled("Phase 2 Kafka 구현체 작성 후 활성화")
    @DisplayName("publishBudgetUpdated - Kafka 토픽으로 이벤트를 전송한다")
    void publishBudgetUpdated_shouldSendToKafkaTopic() {
    }

    @Test
    @Disabled("Phase 2 Kafka 가용 불가 시 graceful 처리")
    @DisplayName("publishAdStatusChanged - Kafka 가용 불가 시 graceful 하게 처리한다")
    void publishAdStatusChanged_whenKafkaUnavailable_shouldHandleGracefully() {
    }
}
