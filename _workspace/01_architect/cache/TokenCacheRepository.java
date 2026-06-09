package com.adscheduler.adapter.cache;

import java.util.Optional;

/**
 * 매체 인증 토큰 캐시 리포지토리.
 *
 * <p>매체 어댑터는 토큰 조회 시 본 캐시를 우선 조회(cache-aside)하고,
 * 캐시 미스 시 {@link com.adscheduler.adapter.repository.TokenRepository}에서
 * 원본을 조회한 뒤 {@link #cacheToken(String, String, long)}로 적재한다.</p>
 *
 * <p>DESIGN NOTE: 인터페이스만 정의하고 구현체는 작성하지 않는다.
 * Phase 2에서 Spring Data Redis(RedisTemplate/StringRedisTemplate) 기반 구현체를
 * 제공한다. 캐시 키 네이밍("adscheduler:token:{platformType}")과 TTL 정책은
 * 구현체에서 결정한다. Redis 접속 비밀번호/호스트 등 자격증명은 외부 설정
 * (application.yml + 환경변수/시크릿 매니저)으로 주입하며 하드코딩하지 않는다.</p>
 */
public interface TokenCacheRepository {

    /**
     * 캐시된 토큰을 조회한다.
     *
     * @param platformType 매체 식별자 (예: "NAVER", "KAKAO", "GOOGLE", "META")
     * @return 캐시된 토큰 (없으면 {@link Optional#empty()})
     */
    Optional<String> getCachedToken(String platformType);

    /**
     * 토큰을 캐시에 적재한다.
     *
     * @param platformType 매체 식별자
     * @param token        캐시할 토큰 값
     * @param ttlSeconds   만료 시간(초)
     */
    void cacheToken(String platformType, String token, long ttlSeconds);

    /**
     * 캐시된 토큰을 제거한다 (토큰 폐기/갱신 시).
     *
     * @param platformType 매체 식별자
     */
    void evictToken(String platformType);
}
