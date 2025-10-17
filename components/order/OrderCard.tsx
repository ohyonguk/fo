'use client';

import React from 'react';
import Link from 'next/link';
import { OrderResponse } from '@/types/order';
import StatusBadge from '@/components/common/StatusBadge';
import { formatCurrency, formatDateTime } from '@/lib/utils/format';

/**
 * OrderCard 컴포넌트 Props 인터페이스
 */
interface OrderCardProps {
  /** 주문 정보 */
  order: OrderResponse;
}

/**
 * 주문 카드 컴포넌트
 *
 * 주문 정보를 카드 형태로 표시
 */
const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  return (
    <Link href={`/orders/${order.orderId}`}>
      <div
        className="
          bg-white rounded-lg shadow-md p-6 mb-4
          hover:shadow-lg transition-shadow duration-200
          cursor-pointer border border-gray-200
        "
      >
        {/* 주문 번호 및 상태 */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-gray-500">주문번호</p>
            <p className="text-lg font-semibold text-gray-900">
              {order.orderNumber}
            </p>
          </div>
          <StatusBadge status={order.status} type="order" />
        </div>

        {/* 상품명 */}
        <div className="mb-3">
          <p className="text-sm text-gray-500">상품명</p>
          <p className="text-base font-medium text-gray-800">
            {order.productName}
          </p>
        </div>

        {/* 주문 금액 */}
        <div className="mb-3">
          <p className="text-sm text-gray-500">주문 금액</p>
          <p className="text-xl font-bold text-blue-600">
            {formatCurrency(order.orderAmount)}원
          </p>
        </div>

        {/* 주문 일시 */}
        <div>
          <p className="text-sm text-gray-500">주문 일시</p>
          <p className="text-sm text-gray-600">
            {formatDateTime(order.createdAt)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default OrderCard;
