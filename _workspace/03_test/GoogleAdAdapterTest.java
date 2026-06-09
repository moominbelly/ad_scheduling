package com.adscheduler.adapter;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.BDDMockito.given;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.adscheduler.adapter.model.AdResult;
import com.adscheduler.adapter.model.AdStatus;
import com.adscheduler.adapter.model.BidRequest;
import com.adscheduler.adapter.model.BidRequest.BidType;
import com.adscheduler.adapter.model.BudgetRequest;
import com.adscheduler.adapter.model.BudgetRequest.BudgetType;
import com.adscheduler.adapter.repository.TokenRepository;

/**
 * GoogleAdAdapter 단위 테스트.
 *
 * <p>매체: GOOGLE / PLATFORM_TYPE = "GOOGLE"</p>
 * <p>각 메서드(setAdStatus / updateBudget / updateBid)에 대해
 * 정상 / 토큰없음 / adId 잘못된 입력 / request(status) null 케이스를 검증한다.</p>
 */
@ExtendWith(MockitoExtension.class)
class GoogleAdAdapterTest {

    private static final String PLATFORM = "GOOGLE";
    private static final String TOKEN = "test-token";
    private static final String AD_ID = "ad-001";
    private static final long AMOUNT = 10000L;
    private static final long BID_AMOUNT = 500L;

    @Mock
    private TokenRepository tokenRepository;

    @InjectMocks
    private GoogleAdAdapter adapter;

    private BudgetRequest budgetRequest() {
        return BudgetRequest.builder().amount(AMOUNT).budgetType(BudgetType.DAILY).build();
    }

    private BidRequest bidRequest() {
        return BidRequest.builder().bidAmount(BID_AMOUNT).bidType(BidType.CPC).build();
    }

    // ===================== setAdStatus =====================

    @Test
    @DisplayName("setAdStatus - 정상 입력이면 성공을 반환한다")
    void setAdStatus_whenValidInput_shouldReturnSuccess() {
        given(tokenRepository.getToken(PLATFORM)).willReturn(TOKEN);

        AdResult result = adapter.setAdStatus(AD_ID, AdStatus.ENABLED);

        assertThat(result.isSuccess()).isTrue();
    }

    @Test
    @DisplayName("setAdStatus - 토큰이 null이면 실패를 반환한다")
    void setAdStatus_whenTokenNull_shouldReturnFailure() {
        given(tokenRepository.getToken(PLATFORM)).willReturn(null);

        AdResult result = adapter.setAdStatus(AD_ID, AdStatus.ENABLED);

        assertThat(result.isSuccess()).isFalse();
        assertThat(result.getMessage()).contains("토큰");
    }

    @Test
    @DisplayName("setAdStatus - adId가 null이면 IllegalArgumentException")
    void setAdStatus_whenAdIdNull_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.setAdStatus(null, AdStatus.ENABLED))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("setAdStatus - adId가 공백이면 IllegalArgumentException")
    void setAdStatus_whenAdIdBlank_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.setAdStatus("  ", AdStatus.ENABLED))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("setAdStatus - status가 null이면 IllegalArgumentException")
    void setAdStatus_whenStatusNull_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.setAdStatus(AD_ID, null))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @Disabled("Phase 2 API 구현 후 활성화 예정")
    @DisplayName("setAdStatus - API 예외 시 실패를 반환한다")
    void setAdStatus_whenApiThrowsException_shouldReturnFailure() {
        // Phase 2에서 실제 HTTP 클라이언트 Mock 처리 후 구현
    }

    // ===================== updateBudget =====================

    @Test
    @DisplayName("updateBudget - 정상 입력이면 성공을 반환한다")
    void updateBudget_whenValidInput_shouldReturnSuccess() {
        given(tokenRepository.getToken(PLATFORM)).willReturn(TOKEN);

        AdResult result = adapter.updateBudget(AD_ID, budgetRequest());

        assertThat(result.isSuccess()).isTrue();
    }

    @Test
    @DisplayName("updateBudget - 토큰이 null이면 실패를 반환한다")
    void updateBudget_whenTokenNull_shouldReturnFailure() {
        given(tokenRepository.getToken(PLATFORM)).willReturn(null);

        AdResult result = adapter.updateBudget(AD_ID, budgetRequest());

        assertThat(result.isSuccess()).isFalse();
        assertThat(result.getMessage()).contains("토큰");
    }

    @Test
    @DisplayName("updateBudget - adId가 null이면 IllegalArgumentException")
    void updateBudget_whenAdIdNull_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.updateBudget(null, budgetRequest()))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("updateBudget - adId가 공백이면 IllegalArgumentException")
    void updateBudget_whenAdIdBlank_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.updateBudget("  ", budgetRequest()))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("updateBudget - request가 null이면 IllegalArgumentException")
    void updateBudget_whenRequestNull_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.updateBudget(AD_ID, null))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @Disabled("Phase 2 API 구현 후 활성화 예정")
    @DisplayName("updateBudget - API 예외 시 실패를 반환한다")
    void updateBudget_whenApiThrowsException_shouldReturnFailure() {
        // Phase 2에서 실제 HTTP 클라이언트 Mock 처리 후 구현
    }

    // ===================== updateBid =====================

    @Test
    @DisplayName("updateBid - 정상 입력이면 성공을 반환한다")
    void updateBid_whenValidInput_shouldReturnSuccess() {
        given(tokenRepository.getToken(PLATFORM)).willReturn(TOKEN);

        AdResult result = adapter.updateBid(AD_ID, bidRequest());

        assertThat(result.isSuccess()).isTrue();
    }

    @Test
    @DisplayName("updateBid - 토큰이 null이면 실패를 반환한다")
    void updateBid_whenTokenNull_shouldReturnFailure() {
        given(tokenRepository.getToken(PLATFORM)).willReturn(null);

        AdResult result = adapter.updateBid(AD_ID, bidRequest());

        assertThat(result.isSuccess()).isFalse();
        assertThat(result.getMessage()).contains("토큰");
    }

    @Test
    @DisplayName("updateBid - adId가 null이면 IllegalArgumentException")
    void updateBid_whenAdIdNull_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.updateBid(null, bidRequest()))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("updateBid - adId가 공백이면 IllegalArgumentException")
    void updateBid_whenAdIdBlank_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.updateBid("  ", bidRequest()))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("updateBid - request가 null이면 IllegalArgumentException")
    void updateBid_whenRequestNull_shouldThrowIllegalArgumentException() {
        assertThatThrownBy(() -> adapter.updateBid(AD_ID, null))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @Disabled("Phase 2 API 구현 후 활성화 예정")
    @DisplayName("updateBid - API 예외 시 실패를 반환한다")
    void updateBid_whenApiThrowsException_shouldReturnFailure() {
        // Phase 2에서 실제 HTTP 클라이언트 Mock 처리 후 구현
    }
}
