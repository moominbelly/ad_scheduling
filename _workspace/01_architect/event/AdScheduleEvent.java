package com.adscheduler.event;

import java.time.LocalDateTime;

/**
 * 광고 스케줄 이벤트 공통 계약.
 *
 * <p>모든 도메인 이벤트(상태 변경/예산 변경/입찰가 변경)는 본 인터페이스를 구현하여
 * 매체 식별자, 광고 식별자, 발생 시각을 일관된 형태로 노출한다. Kafka 퍼블리셔 및
 * 소비자는 본 공통 계약에 의존하여 라우팅/로깅을 수행할 수 있다.</p>
 *
 * <p>DESIGN NOTE: 추상 클래스 대신 인터페이스로 정의하여 각 이벤트 모델이
 * Lombok {@code @Data @Builder}를 자유롭게 사용하도록 한다(다중 상속 제약 회피).
 * 공통 필드는 각 구현체가 보유하고 getter로 노출한다.</p>
 */
public interface AdScheduleEvent {

    /**
     * @return 매체 식별자 (예: "NAVER", "KAKAO", "GOOGLE", "META")
     */
    String getPlatformType();

    /**
     * @return 매체 광고 식별자
     */
    String getAdId();

    /**
     * @return 이벤트 발생 시각
     */
    LocalDateTime getOccurredAt();
}
