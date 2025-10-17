'use client';

import React from 'react';
import { getOrderStatusText, getPaymentStatusText } from '@/lib/utils/format';

/**
 * StatusBadge 컴포넌트 Props 인터페이스
 */
interface StatusBadgeProps {
  /** 상태 값 */
  status: string;
  /** 상태 타입 (주문 또는 결제) */
  type?: 'order' | 'payment';
}

/**
 * 상태 뱃지 컴포넌트
 *
 * 주문 또는 결제 상태를 색상이 있는 뱃지로 표시
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type = 'order' }) => {
  // 상태별 색상 매핑
  const getColorClass = (): string => {
    if (type === 'order') {
      switch (status) {
        case 'PENDING':
          return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'COMPLETED':
          return 'bg-green-100 text-green-800 border-green-200';
        case 'CANCELLED':
          return 'bg-gray-100 text-gray-800 border-gray-200';
        default:
          return 'bg-gray-100 text-gray-800 border-gray-200';
      }
    } else {
      // payment
      switch (status) {
        case 'PREPARED':
          return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'APPROVED':
          return 'bg-green-100 text-green-800 border-green-200';
        case 'CANCELLED':
          return 'bg-gray-100 text-gray-800 border-gray-200';
        case 'FAILED':
          return 'bg-red-100 text-red-800 border-red-200';
        default:
          return 'bg-gray-100 text-gray-800 border-gray-200';
      }
    }
  };

  // 한글 텍스트 가져오기
  const getText = (): string => {
    return type === 'order'
      ? getOrderStatusText(status)
      : getPaymentStatusText(status);
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full
        text-xs font-medium border
        ${getColorClass()}
      `}
    >
      {getText()}
    </span>
  );
};

export default StatusBadge;
