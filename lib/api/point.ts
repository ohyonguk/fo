/**
 * 적립금 API 서비스
 */

import apiClient from '@/lib/api-client';
import { ApiResponse } from '@/types/api';
import { PointBalanceResponse } from '@/types/payment';

/**
 * 적립금 관련 API 호출 함수들
 */
export const pointApi = {
  /**
   * 적립금 잔액 조회
   * @returns 적립금 잔액 정보
   */
  getBalance: async (): Promise<ApiResponse<PointBalanceResponse>> => {
    const response = await apiClient.get<ApiResponse<PointBalanceResponse>>(
      '/points/balance'
    );
    return response.data;
  },
};
