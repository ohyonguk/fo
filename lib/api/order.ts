/**
 * 주문 API 서비스
 */

import apiClient from '@/lib/api-client';
import { ApiResponse } from '@/types/api';
import {
  OrderCreateRequest,
  OrderResponse,
  OrderListResponse,
} from '@/types/order';

/**
 * 주문 관련 API 호출 함수들
 */
export const orderApi = {
  /**
   * 주문 생성
   * @param data 주문 생성 요청 데이터
   * @returns 생성된 주문 정보
   */
  createOrder: async (data: OrderCreateRequest): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.post<ApiResponse<OrderResponse>>(
      '/orders',
      data
    );
    return response.data;
  },

  /**
   * 주문 목록 조회 (페이징)
   * @param page 페이지 번호 (0부터 시작)
   * @param size 페이지 크기
   * @returns 주문 목록
   */
  getOrders: async (
    page: number = 0,
    size: number = 10
  ): Promise<ApiResponse<OrderListResponse>> => {
    const response = await apiClient.get<ApiResponse<OrderListResponse>>(
      `/orders?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * 주문 상세 조회
   * @param orderId 주문 ID
   * @returns 주문 상세 정보
   */
  getOrderById: async (orderId: number): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.get<ApiResponse<OrderResponse>>(
      `/orders/${orderId}`
    );
    return response.data;
  },

  /**
   * 주문 취소
   * @param orderId 주문 ID
   * @returns 취소된 주문 정보
   */
  cancelOrder: async (orderId: number): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.put<ApiResponse<OrderResponse>>(
      `/orders/${orderId}/cancel`
    );
    return response.data;
  },
};
