package com.adscheduler.adapter.repository;

/**
 * 매체별 인증 토큰 조회 리포지토리.
 *
 * <p>각 광고 매체 어댑터가 API 호출 시 사용할 인증 토큰을 조회한다.</p>
 *
 * <p>DESIGN NOTE: 본 인터페이스는 계약만 정의하며 구현체를 작성하지 않는다.
 * 실제 구현은 기존 운영 DB(토큰 저장소)와 연동하는 Phase 2에서 제공된다.
 * 도메인 계층이 영속화 기술(JPA/JDBC 등)에 의존하지 않도록 순수 인터페이스로 분리한다.</p>
 */
public interface TokenRepository {

    /**
     * 매체 타입에 해당하는 인증 토큰을 조회한다.
     *
     * @param platformType 매체 식별자 (예: "NAVER", "KAKAO", "GOOGLE", "META")
     * @return 유효한 인증 토큰 문자열
     */
    String getToken(String platformType);
}
