package com.adscheduler.storage;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * AdStorageService 단위 테스트 (Phase 2 stub).
 *
 * <p>S3 기반 리포트 스토리지 구현체 작성 후 활성화한다.</p>
 */
@ExtendWith(MockitoExtension.class)
class AdStorageServiceTest {

    @Mock
    private AdStorageService storageService;

    @Test
    @Disabled("Phase 2 S3 구현체 작성 후 활성화")
    @DisplayName("uploadReport - S3 키를 반환한다")
    void uploadReport_shouldReturnS3Key() {
    }

    @Test
    @Disabled("Phase 2 S3 가용 불가 시 예외 처리")
    @DisplayName("uploadReport - S3 가용 불가 시 예외를 던진다")
    void uploadReport_whenS3Unavailable_shouldThrowException() {
    }

    @Test
    @Disabled("Phase 2 S3 구현체 작성 후 활성화")
    @DisplayName("downloadReport - 리포트 내용을 반환한다")
    void downloadReport_shouldReturnContent() {
    }
}
