# Phase 2 연동 의존성 목록

Phase 1(아키텍처 골격)에서는 인터페이스/모델/스텁만 정의하므로 인프라 의존성이 필요 없다.
아래 의존성은 **Phase 2 인프라 연동 시** 추가한다.

## 기술 매핑

| 영역 | 인터페이스 | Phase 2 구현 기술 |
|------|-----------|------------------|
| 토큰 영속화 | `TokenRepository` | Spring Data JPA + MySQL |
| 토큰 캐시 | `TokenCacheRepository` | Spring Data Redis |
| 이벤트 발행 | `AdScheduleEventPublisher` | Spring Kafka |
| 파일 저장 | `AdStorageService` | AWS SDK for Java v2 (S3) |

## Gradle (build.gradle)

```groovy
dependencies {
    // Redis — 토큰 캐싱
    implementation 'org.springframework.boot:spring-boot-starter-data-redis'

    // Kafka — 비동기 이벤트 스트리밍
    implementation 'org.springframework.kafka:spring-kafka'

    // AWS S3 — 리포트 파일 저장
    implementation 'software.amazon.awssdk:s3'

    // JPA — 기존 운영 DB 연동
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'

    // MySQL 드라이버
    runtimeOnly 'com.mysql:mysql-connector-j'
}
```

> AWS SDK는 BOM 사용을 권장한다:
> ```groovy
> implementation platform('software.amazon.awssdk:bom:2.x.x')
> implementation 'software.amazon.awssdk:s3'
> ```

## Maven (pom.xml)

```xml
<dependencies>
    <!-- Redis -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-redis</artifactId>
    </dependency>

    <!-- Kafka -->
    <dependency>
        <groupId>org.springframework.kafka</groupId>
        <artifactId>spring-kafka</artifactId>
    </dependency>

    <!-- AWS S3 -->
    <dependency>
        <groupId>software.amazon.awssdk</groupId>
        <artifactId>s3</artifactId>
    </dependency>

    <!-- JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <!-- MySQL 드라이버 -->
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>
</dependencies>
```

## 보안 원칙 (민감 정보 외부화)

다음 자격증명은 **코드/리포지토리에 하드코딩 금지**. `application.yml` + 환경변수 또는
시크릿 매니저(AWS Secrets Manager / Parameter Store)로 주입한다.

| 항목 | 주입 방식 |
|------|----------|
| Redis 비밀번호/호스트 | `spring.data.redis.*` ← 환경변수 |
| Kafka 브로커/SASL 자격증명 | `spring.kafka.*` ← 환경변수 |
| AWS 자격증명 | IAM 역할 / `DefaultCredentialsProvider` 체인 (코드에 키 미보관) |
| S3 버킷명/리전 | `@Value("${aws.s3.bucket}")`, `@Value("${aws.s3.region}")` |
| MySQL 접속 정보 | `spring.datasource.*` ← 환경변수 |

## Phase 2 구현 대상 (미작성 인터페이스)

- [ ] `TokenRepository` 구현체 (JPA/JDBC)
- [ ] `TokenCacheRepository` 구현체 (RedisTemplate)
- [ ] `AdScheduleEventPublisher` 구현체 (KafkaTemplate)
- [ ] `AdStorageService` 구현체 (S3Client)
- [ ] `NaverAdAdapter` / `KakaoAdAdapter` / `GoogleAdAdapter` / `MetaAdAdapter` 실제 API 호출 로직
