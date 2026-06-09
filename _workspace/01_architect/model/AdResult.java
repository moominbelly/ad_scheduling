package com.adscheduler.adapter.model;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * 광고 제어 작업의 공통 결과 모델.
 *
 * <p>모든 어댑터 메서드는 성공/실패를 예외가 아닌 본 객체로 반환한다.
 * 정적 팩토리 메서드 {@link #success()} / {@link #failure(String)}를 통해 생성한다.</p>
 *
 * <p>DESIGN NOTE: 생성 시점의 타임스탬프를 팩토리 내부에서 자동 채워(감사/로깅 용도)
 * 호출자가 시간 주입을 누락하지 않도록 한다. 결과 객체는 불변에 가깝게 다루되,
 * Lombok 직렬화/빌더 호환을 위해 {@code @Data}를 사용한다.</p>
 */
@Data
@Builder
@AllArgsConstructor
public class AdResult {

    /** 처리 성공 여부 */
    private boolean success;

    /** 결과 메시지 (성공/실패 사유) */
    private String message;

    /** 결과 생성 시각 */
    private LocalDateTime timestamp;

    /**
     * 성공 결과를 생성한다.
     *
     * @return 성공 상태의 {@link AdResult}
     */
    public static AdResult success() {
        return AdResult.builder()
                .success(true)
                .message("SUCCESS")
                .timestamp(LocalDateTime.now())
                .build();
    }

    /**
     * 실패 결과를 생성한다.
     *
     * @param message 실패 사유 메시지
     * @return 실패 상태의 {@link AdResult}
     */
    public static AdResult failure(String message) {
        return AdResult.builder()
                .success(false)
                .message(message)
                .timestamp(LocalDateTime.now())
                .build();
    }
}
