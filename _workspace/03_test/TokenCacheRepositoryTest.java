package com.adscheduler.adapter.cache;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * TokenCacheRepository 단위 테스트 (Phase 2 stub).
 *
 * <p>Redis 기반 토큰 캐시 구현체 작성 후 활성화한다.</p>
 */
@ExtendWith(MockitoExtension.class)
class TokenCacheRepositoryTest {

    @Mock
    private TokenCacheRepository cacheRepository;

    @Test
    @Disabled("Phase 2 Redis 구현체 작성 후 활성화")
    @DisplayName("getCachedToken - 캐시 히트 시 토큰을 반환한다")
    void getCachedToken_whenCacheHit_shouldReturnToken() {
    }

    @Test
    @Disabled("Phase 2 Redis 구현체 작성 후 활성화")
    @DisplayName("getCachedToken - 캐시 미스 시 빈 Optional을 반환한다")
    void getCachedToken_whenCacheMiss_shouldReturnEmpty() {
    }

    @Test
    @Disabled("Phase 2 Redis 구현체 작성 후 활성화")
    @DisplayName("cacheToken - TTL과 함께 토큰을 저장한다")
    void cacheToken_shouldStoreWithTtl() {
    }

    @Test
    @Disabled("Phase 2 Redis 구현체 작성 후 활성화")
    @DisplayName("evictToken - 캐시에서 토큰을 제거한다")
    void evictToken_shouldRemoveFromCache() {
    }
}
