/**
 * 주문 관련 타입 정의
 */

/**
 * 주문 상태
 */
export type OrderStatus = 'PENDING' | 'COMPLETED' | 'CANCELLED';

/**
 * 주문 생성 요청 데이터
 */
export interface OrderCreateRequest {
  /** 상품명 */
  productName: string;
  /** 주문 금액 */
  orderAmount: number;
}

/**
 * 주문 정보 응답 데이터
 */
export interface OrderResponse {
  /** 주문 ID */
  orderId: number;
  /** 회원 ID */
  memberId: number;
  /** 주문 번호 */
  orderNumber: string;
  /** 상품명 */
  productName: string;
  /** 주문 금액 */
  orderAmount: number;
  /** 주문 상태 */
  status: OrderStatus;
  /** 생성일시 */
  createdAt: string;
  /** 수정일시 */
  updatedAt: string;
}

/**
 * 주문 목록 응답 데이터
 */
export interface OrderListResponse {
  /** 주문 목록 */
  orders: OrderResponse[];
  /** 현재 페이지 */
  currentPage: number;
  /** 전체 페이지 수 */
  totalPages: number;
  /** 전체 주문 수 */
  totalElements: number;
}
