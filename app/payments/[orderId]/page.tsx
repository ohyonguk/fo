'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { orderApi } from '@/lib/api/order';
import { paymentApi } from '@/lib/api/payment';
import { pointApi } from '@/lib/api/point';
import { OrderResponse } from '@/types/order';
import { PaymentMethod, PgType } from '@/types/payment';
import { formatCurrency } from '@/lib/utils/format';

/**
 * 결제 페이지
 */
export default function PaymentPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = parseInt(params.orderId as string, 10);

  // 주문 정보
  const [order, setOrder] = useState<OrderResponse | null>(null);

  // 적립금 잔액
  const [pointBalance, setPointBalance] = useState(0);

  // 결제 정보
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CARD');
  const [pointAmount, setPointAmount] = useState(0);

  // 로딩 상태
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);

  // 에러 상태
  const [error, setError] = useState<string>('');

  /**
   * 주문 정보 조회
   */
  const fetchOrder = async () => {
    try {
      const response = await orderApi.getOrderById(orderId);
      if (response.success && response.data) {
        setOrder(response.data);
      } else {
        setError(response.message || '주문 정보를 불러오는데 실패했습니다.');
      }
    } catch (err: any) {
      setError('주문 정보를 불러오는 중 오류가 발생했습니다.');
    }
  };

  /**
   * 적립금 잔액 조회
   */
  const fetchPointBalance = async () => {
    try {
      const response = await pointApi.getBalance();
      if (response.success && response.data) {
        setPointBalance(response.data.balance);
      }
    } catch (err: any) {
      // 적립금 조회 실패는 무시 (잔액 0으로 처리)
      console.error('Point balance error:', err);
    }
  };

  /**
   * 초기화
   */
  useEffect(() => {
    const initialize = async () => {
      setLoading(true);
      await Promise.all([fetchOrder(), fetchPointBalance()]);
      setLoading(false);
    };
    initialize();
  }, [orderId]);

  /**
   * 최종 결제 금액 계산
   */
  const calculateFinalAmount = (): number => {
    if (!order) return 0;
    return Math.max(0, order.orderAmount - pointAmount);
  };

  /**
   * 적립금 사용 금액 변경
   */
  const handlePointAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value || '0', 10);
    const maxPoint = Math.min(pointBalance, order?.orderAmount || 0);
    setPointAmount(Math.min(value, maxPoint));
  };

  /**
   * 전액 사용
   */
  const useAllPoints = () => {
    if (order) {
      const maxPoint = Math.min(pointBalance, order.orderAmount);
      setPointAmount(maxPoint);
    }
  };

  /**
   * 결제 처리
   */
  const handlePayment = async () => {
    if (!order) return;

    setPaymentLoading(true);
    setError('');

    try {
      // 1. 결제 준비
      const prepareResponse = await paymentApi.preparePayment({
        orderId: order.orderId,
        pgType: 'INICIS' as PgType, // 기본 PG사 (추후 선택 가능하도록 개선)
        paymentMethod,
        paymentAmount: calculateFinalAmount(),
        pointAmount,
      });

      if (!prepareResponse.success || !prepareResponse.data) {
        setError(prepareResponse.message || '결제 준비에 실패했습니다.');
        setPaymentLoading(false);
        return;
      }

      const payment = prepareResponse.data;

      // 2. PG사 결제창 호출 (Mock - 실제로는 PG사 SDK 사용)
      // 여기서는 자동으로 승인 처리
      const mockPgTid = `PG_${Date.now()}`;

      // 3. 결제 승인
      const approveResponse = await paymentApi.approvePayment({
        paymentId: payment.paymentId,
        pgTid: mockPgTid,
      });

      if (approveResponse.success) {
        // 결제 완료 - 완료 페이지로 이동
        router.push(`/payments/complete?paymentId=${payment.paymentId}`);
      } else {
        setError(approveResponse.message || '결제 승인에 실패했습니다.');
      }
    } catch (err: any) {
      console.error('Payment error:', err);
      setError(
        err.response?.data?.message ||
          '결제 처리 중 오류가 발생했습니다.'
      );
    } finally {
      setPaymentLoading(false);
    }
  };

  // 로딩 상태
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">결제 정보를 불러오는 중...</p>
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
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error}
          </div>
          <div className="mt-4">
            <Button variant="secondary" onClick={() => router.push('/orders')}>
              주문 목록으로
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">결제하기</h1>
          <p className="mt-2 text-gray-600">
            주문번호: {order.orderNumber}
          </p>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* 주문 정보 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">주문 정보</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">상품명</span>
              <span className="font-medium">{order.productName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">주문 금액</span>
              <span className="font-bold text-lg">
                {formatCurrency(order.orderAmount)}원
              </span>
            </div>
          </div>
        </div>

        {/* 결제 방법 선택 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">결제 방법</h2>
          <div className="space-y-2">
            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="paymentMethod"
                value="CARD"
                checked={paymentMethod === 'CARD'}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="mr-3"
              />
              <span>신용카드</span>
            </label>
            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="paymentMethod"
                value="BANK_TRANSFER"
                checked={paymentMethod === 'BANK_TRANSFER'}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="mr-3"
              />
              <span>계좌이체</span>
            </label>
            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="paymentMethod"
                value="VIRTUAL_ACCOUNT"
                checked={paymentMethod === 'VIRTUAL_ACCOUNT'}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="mr-3"
              />
              <span>가상계좌</span>
            </label>
          </div>
        </div>

        {/* 적립금 사용 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900">적립금 사용</h2>
            <span className="text-sm text-gray-600">
              보유: {formatCurrency(pointBalance)}원
            </span>
          </div>
          <div className="flex space-x-2">
            <Input
              type="number"
              label=""
              value={pointAmount === 0 ? '' : String(pointAmount)}
              onChange={handlePointAmountChange}
              placeholder="사용할 적립금"
            />
            <Button variant="secondary" onClick={useAllPoints}>
              전액 사용
            </Button>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            최대 {formatCurrency(Math.min(pointBalance, order.orderAmount))}원까지 사용 가능
          </p>
        </div>

        {/* 최종 결제 금액 */}
        <div className="bg-blue-50 rounded-lg shadow-md p-6 mb-6">
          <div className="space-y-3">
            <div className="flex justify-between text-gray-700">
              <span>주문 금액</span>
              <span>{formatCurrency(order.orderAmount)}원</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>적립금 사용</span>
              <span className="text-red-600">-{formatCurrency(pointAmount)}원</span>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="text-lg font-bold">최종 결제 금액</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatCurrency(calculateFinalAmount())}원
              </span>
            </div>
          </div>
        </div>

        {/* 결제 버튼 */}
        <div className="flex space-x-4">
          <Button
            variant="secondary"
            onClick={() => router.push(`/orders/${orderId}`)}
            fullWidth
            disabled={paymentLoading}
          >
            취소
          </Button>
          <Button
            variant="primary"
            onClick={handlePayment}
            fullWidth
            loading={paymentLoading}
            disabled={paymentLoading}
          >
            {formatCurrency(calculateFinalAmount())}원 결제하기
          </Button>
        </div>
      </div>
    </div>
  );
}
