'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/common/Button';
import StatusBadge from '@/components/common/StatusBadge';
import { paymentApi } from '@/lib/api/payment';
import { PaymentResponse } from '@/types/payment';
import { formatCurrency, formatDateTime } from '@/lib/utils/format';

/**
 * 결제 완료 페이지
 */
export default function PaymentCompletePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('paymentId');

  // 결제 정보
  const [payment, setPayment] = useState<PaymentResponse | null>(null);

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState<string>('');

  /**
   * 결제 정보 조회
   */
  const fetchPayment = async () => {
    if (!paymentId) {
      setError('결제 정보를 찾을 수 없습니다.');
      setLoading(false);
      return;
    }

    try {
      const response = await paymentApi.getPaymentById(parseInt(paymentId, 10));

      if (response.success && response.data) {
        setPayment(response.data);
      } else {
        setError(response.message || '결제 정보를 불러오는데 실패했습니다.');
      }
    } catch (err: any) {
      setError('결제 정보를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayment();
  }, [paymentId]);

  // 로딩 상태
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">결제 정보를 확인하는 중...</p>
          </div>
        </div>
      </div>
    );
  }

  // 에러 상태
  if (error || !payment) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error || '결제 정보를 찾을 수 없습니다.'}
          </div>
          <div className="mt-4">
            <Button variant="secondary" onClick={() => router.push('/')}>
              홈으로
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 성공 아이콘 */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            결제가 완료되었습니다
          </h1>
          <p className="text-gray-600">
            결제가 성공적으로 처리되었습니다
          </p>
        </div>

        {/* 결제 정보 카드 */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          {/* 결제번호 및 상태 */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b">
            <div>
              <p className="text-sm text-gray-500">결제번호</p>
              <p className="text-xl font-bold text-gray-900">
                {payment.paymentNumber}
              </p>
            </div>
            <StatusBadge status={payment.status} type="payment" />
          </div>

          {/* 결제 상세 정보 */}
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">주문 ID</span>
              <span className="font-medium">{payment.orderId}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">결제 방법</span>
              <span className="font-medium">
                {payment.paymentMethod === 'CARD'
                  ? '신용카드'
                  : payment.paymentMethod === 'BANK_TRANSFER'
                  ? '계좌이체'
                  : '가상계좌'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">결제 금액</span>
              <span className="font-medium">
                {formatCurrency(payment.paymentAmount)}원
              </span>
            </div>

            {payment.pointAmount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">적립금 사용</span>
                <span className="font-medium text-red-600">
                  -{formatCurrency(payment.pointAmount)}원
                </span>
              </div>
            )}

            <div className="flex justify-between pt-4 border-t">
              <span className="text-lg font-bold">총 결제 금액</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatCurrency(payment.totalAmount)}원
              </span>
            </div>

            {payment.approvedAt && (
              <div className="flex justify-between">
                <span className="text-gray-600">결제 승인 일시</span>
                <span className="text-sm text-gray-700">
                  {formatDateTime(payment.approvedAt)}
                </span>
              </div>
            )}

            {payment.pgTid && (
              <div className="flex justify-between">
                <span className="text-gray-600">PG 거래 ID</span>
                <span className="text-sm font-mono text-gray-700">
                  {payment.pgTid}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 버튼 그룹 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/" className="flex-1">
            <Button variant="secondary" fullWidth>
              홈으로
            </Button>
          </Link>
          <Link href="/orders" className="flex-1">
            <Button variant="primary" fullWidth>
              주문 내역 보기
            </Button>
          </Link>
        </div>

        {/* 안내 메시지 */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            결제 내역은 마이페이지에서 확인하실 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
