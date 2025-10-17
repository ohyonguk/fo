/**
 * 결제 관련 타입 정의
 */

/**
 * 결제 상태
 */
export type PaymentStatus = 'PREPARED' | 'APPROVED' | 'CANCELLED' | 'FAILED';

/**
 * PG사 타입
 */
export type PgType = 'INICIS' | 'NICEPAY';

/**
 * 결제 방법
 */
export type PaymentMethod = 'CARD' | 'BANK_TRANSFER' | 'VIRTUAL_ACCOUNT';

/**
 * 결제 준비 요청 데이터
 */
export interface PaymentPrepareRequest {
  /** 주문 ID */
  orderId: number;
  /** PG사 타입 */
  pgType: PgType;
  /** 결제 방법 */
  paymentMethod: PaymentMethod;
  /** 결제 금액 */
  paymentAmount: number;
  /** 적립금 사용 금액 */
  pointAmount: number;
}

/**
 * 결제 승인 요청 데이터
 */
export interface PaymentApproveRequest {
  /** 결제 ID */
  paymentId: number;
  /** PG사 거래 ID */
  pgTid: string;
}

/**
 * 결제 취소 요청 데이터
 */
export interface PaymentCancelRequest {
  /** 취소 사유 */
  cancelReason?: string;
}

/**
 * 결제 정보 응답 데이터
 */
export interface PaymentResponse {
  /** 결제 ID */
  paymentId: number;
  /** 주문 ID */
  orderId: number;
  /** 회원 ID */
  memberId: number;
  /** 결제 번호 */
  paymentNumber: string;
  /** PG사 타입 */
  pgType: PgType;
  /** 결제 방법 */
  paymentMethod: PaymentMethod;
  /** 결제 금액 */
  paymentAmount: number;
  /** 적립금 사용 금액 */
  pointAmount: number;
  /** 총 결제 금액 */
  totalAmount: number;
  /** 결제 상태 */
  status: PaymentStatus;
  /** PG사 거래 ID */
  pgTid?: string;
  /** 승인 일시 */
  approvedAt?: string;
  /** 취소 일시 */
  cancelledAt?: string;
  /** 생성일시 */
  createdAt: string;
  /** 수정일시 */
  updatedAt: string;
}

/**
 * 결제 목록 응답 데이터
 */
export interface PaymentListResponse {
  /** 결제 목록 */
  payments: PaymentResponse[];
  /** 현재 페이지 */
  currentPage: number;
  /** 전체 페이지 수 */
  totalPages: number;
  /** 전체 결제 수 */
  totalElements: number;
}

/**
 * 적립금 잔액 응답 데이터
 */
export interface PointBalanceResponse {
  /** 적립금 ID */
  pointId: number;
  /** 회원 ID */
  memberId: number;
  /** 잔액 */
  balance: number;
}
