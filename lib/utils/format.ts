/**
 * 포맷팅 유틸리티 함수
 */

/**
 * 숫자를 천 단위 콤마 형식으로 변환
 * @param amount 금액
 * @returns 포맷된 문자열
 */
export const formatCurrency = (amount: number): string => {
  return amount.toLocaleString('ko-KR');
};

/**
 * 날짜를 한국 시간 형식으로 변환
 * @param dateString ISO 날짜 문자열
 * @returns 포맷된 날짜 문자열
 */
export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

/**
 * 주문 상태를 한글로 변환
 * @param status 주문 상태
 * @returns 한글 상태명
 */
export const getOrderStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    PENDING: '대기중',
    COMPLETED: '완료',
    CANCELLED: '취소됨',
  };
  return statusMap[status] || status;
};

/**
 * 결제 상태를 한글로 변환
 * @param status 결제 상태
 * @returns 한글 상태명
 */
export const getPaymentStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    PREPARED: '준비중',
    APPROVED: '승인됨',
    CANCELLED: '취소됨',
    FAILED: '실패',
  };
  return statusMap[status] || status;
};
