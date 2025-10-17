/**
 * 결제 API 서비스
 */

import apiClient from '@/lib/api-client';
import { ApiResponse } from '@/types/api';
import {
  PaymentPrepareRequest,
  PaymentApproveRequest,
  PaymentCancelRequest,
  PaymentResponse,
  PaymentListResponse,
} from '@/types/payment';

/**
 * 결제 관련 API 호출 함수들
 */
export const paymentApi = {
  /**
   * 결제 준비
   * @param data 결제 준비 요청 데이터
   * @returns 준비된 결제 정보
   */
  preparePayment: async (
    data: PaymentPrepareRequest
  ): Promise<ApiResponse<PaymentResponse>> => {
    const response = await apiClient.post<ApiResponse<PaymentResponse>>(
      '/payments/prepare',
      data
    );
    return response.data;
  },

  /**
   * 결제 승인
   * @param data 결제 승인 요청 데이터
   * @returns 승인된 결제 정보
   */
  approvePayment: async (
    data: PaymentApproveRequest
  ): Promise<ApiResponse<PaymentResponse>> => {
    const response = await apiClient.post<ApiResponse<PaymentResponse>>(
      '/payments/approve',
      data
    );
    return response.data;
  },

  /**
   * 결제 취소
   * @param paymentId 결제 ID
   * @param data 취소 요청 데이터
   * @returns 취소된 결제 정보
   */
  cancelPayment: async (
    paymentId: number,
    data?: PaymentCancelRequest
  ): Promise<ApiResponse<PaymentResponse>> => {
    const response = await apiClient.post<ApiResponse<PaymentResponse>>(
      `/payments/${paymentId}/cancel`,
      data || {}
    );
    return response.data;
  },

  /**
   * 결제 상세 조회
   * @param paymentId 결제 ID
   * @returns 결제 상세 정보
   */
  getPaymentById: async (
    paymentId: number
  ): Promise<ApiResponse<PaymentResponse>> => {
    const response = await apiClient.get<ApiResponse<PaymentResponse>>(
      `/payments/${paymentId}`
    );
    return response.data;
  },

  /**
   * 결제 목록 조회 (페이징)
   * @param page 페이지 번호 (0부터 시작)
   * @param size 페이지 크기
   * @returns 결제 목록
   */
  getPayments: async (
    page: number = 0,
    size: number = 10
  ): Promise<ApiResponse<PaymentListResponse>> => {
    const response = await apiClient.get<ApiResponse<PaymentListResponse>>(
      `/payments?page=${page}&size=${size}`
    );
    return response.data;
  },
};
