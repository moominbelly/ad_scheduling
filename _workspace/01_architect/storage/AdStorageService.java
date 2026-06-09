package com.adscheduler.storage;

/**
 * 광고 리포트 파일 스토리지 서비스.
 *
 * <p>광고 성과 리포트 등의 파일을 오브젝트 스토리지(AWS S3)에 업로드/다운로드/삭제한다.</p>
 *
 * <p>DESIGN NOTE: 인터페이스만 정의하고 구현체는 작성하지 않는다.
 * Phase 2에서 AWS SDK for Java v2(software.amazon.awssdk:s3) 기반 구현체를 제공한다.
 * S3 버킷명/리전은 {@code @Value}로 외부 설정(application.yml + 환경변수)에서 주입하며
 * 코드에 하드코딩하지 않는다. AWS 자격증명 또한 코드에 두지 않고 IAM 역할 또는
 * DefaultCredentialsProvider 체인(환경변수/인스턴스 프로파일/시크릿 매니저)으로 해결한다.</p>
 */
public interface AdStorageService {

    /**
     * 리포트 파일을 업로드한다.
     *
     * @param fileName    원본 파일명
     * @param content     파일 바이트 콘텐츠
     * @param contentType MIME 타입 (예: "text/csv", "application/pdf")
     * @return 저장된 오브젝트의 S3 키
     */
    String uploadReport(String fileName, byte[] content, String contentType);

    /**
     * 리포트 파일을 다운로드한다.
     *
     * @param s3Key S3 오브젝트 키
     * @return 파일 바이트 콘텐츠
     */
    byte[] downloadReport(String s3Key);

    /**
     * 리포트 파일을 삭제한다.
     *
     * @param s3Key S3 오브젝트 키
     */
    void deleteReport(String s3Key);
}
