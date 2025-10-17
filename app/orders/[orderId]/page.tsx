'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Button from '@/components/common/Button';
import StatusBadge from '@/components/common/StatusBadge';
import { orderApi } from '@/lib/api/order';
import { OrderResponse } from '@/types/order';
import { formatCurrency, formatDateTime } from '@/lib/utils/format';

/**
 * 주문 상세 페이지
 */
export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = parseInt(params.orderId as string, 10);

  // 주문 정보
  const [order, setOrder] = useState<OrderResponse | null>(null);

  // 로딩 상태
  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState(false);

  // 에러 상태
  const [error, setError] = useState<string>('');

  // 취소 확인 모달
  const [showCancelModal, setShowCancelModal] = useState(false);

  /**
   * 주문 상세 조회
   */
  const fetchOrder = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await orderApi.getOrderById(orderId);

      if (response.success && response.data) {
        setOrder(response.data);
      } else {
        setError(response.message || '주문 정보를 불러오는데 실패했습니다.');
      }
    } catch (err: any) {
      console.error('Fetch order error:', err);
      setError(
        err.response?.data?.message ||
          '주문 정보를 불러오는 중 오류가 발생했습니다.'
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * 주문 취소 처리
   */
  const handleCancelOrder = async () => {
    setCancelLoading(true);

    try {
      const response = await orderApi.cancelOrder(orderId);

      if (response.success) {
        // 주문 목록으로 리다이렉트
        router.push('/orders');
      } else {
        setError(response.message || '주문 취소에 실패했습니다.');
      }
    } catch (err: any) {
      console.error('Cancel order error:', err);
      setError(
        err.response?.data?.message ||
          '주문 취소 중 오류가 발생했습니다.'
      );
    } finally {
      setCancelLoading(false);
      setShowCancelModal(false);
    }
  };

  /**
   * 결제하기
   */
  const handlePayment = () => {
    router.push(`/payments/${orderId}`);
  };

  /**
   * 컴포넌트 마운트 시 주문 정보 조회
   */
  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  // 로딩 상태
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">주문 정보를 불러오는 중...</p>
          </div>
        </div>
      </div>
    );
  }

  // 에러 상태
  if (error && !order) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div
            className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600"
            role="alert"
          >
            {error}
          </div>
          <div className="mt-4">
            <Button variant="secondary" onClick={() => router.push('/orders')}>
              목록으로 돌아가기
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">주문 상세</h1>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* 주문 정보 카드 */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          {/* 주문번호 및 상태 */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b">
            <div>
              <p className="text-sm text-gray-500">주문번호</p>
              <p className="text-xl font-bold text-gray-900">
                {order.orderNumber}
              </p>
            </div>
            <StatusBadge status={order.status} type="order" />
          </div>

          {/* 상품 정보 */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">상품명</p>
              <p className="text-lg font-medium text-gray-800">
                {order.productName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">주문 금액</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(order.orderAmount)}원
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">주문 일시</p>
              <p className="text-base text-gray-700">
                {formatDateTime(order.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* 버튼 그룹 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="secondary"
            onClick={() => router.push('/orders')}
            fullWidth
          >
            목록으로
          </Button>

          {order.status === 'PENDING' && (
            <>
              <Button
                variant="primary"
                onClick={handlePayment}
                fullWidth
              >
                결제하기
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowCancelModal(true)}
                fullWidth
              >
                주문 취소
              </Button>
            </>
          )}
        </div>

        {/* 취소 확인 모달 */}
        {showCancelModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                주문을 취소하시겠습니까?
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                이 작업은 되돌릴 수 없습니다.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="secondary"
                  onClick={() => setShowCancelModal(false)}
                  disabled={cancelLoading}
                  fullWidth
                >
                  아니오
                </Button>
                <Button
                  variant="primary"
                  onClick={handleCancelOrder}
                  loading={cancelLoading}
                  disabled={cancelLoading}
                  fullWidth
                >
                  예, 취소합니다
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
