'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { orderApi } from '@/lib/api/order';
import { OrderCreateRequest } from '@/types/order';

/**
 * 주문 생성 페이지
 */
export default function NewOrderPage() {
  const router = useRouter();

  // 폼 상태
  const [formData, setFormData] = useState<OrderCreateRequest>({
    productName: '',
    orderAmount: 0,
  });

  // 에러 상태
  const [errors, setErrors] = useState<Partial<Record<keyof OrderCreateRequest, string>>>({});

  // API 에러
  const [apiError, setApiError] = useState<string>('');

  // 로딩 상태
  const [loading, setLoading] = useState(false);

  /**
   * 폼 검증
   */
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof OrderCreateRequest, string>> = {};

    if (!formData.productName.trim()) {
      newErrors.productName = '상품명을 입력해주세요.';
    } else if (formData.productName.length < 2) {
      newErrors.productName = '상품명은 2자 이상 입력해주세요.';
    }

    if (!formData.orderAmount || formData.orderAmount <= 0) {
      newErrors.orderAmount = '주문 금액을 입력해주세요.';
    } else if (formData.orderAmount < 100) {
      newErrors.orderAmount = '주문 금액은 최소 100원 이상이어야 합니다.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Input 변경 핸들러
   */
  const handleChange = (field: keyof OrderCreateRequest) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    let value: string | number = e.target.value;

    // 금액 필드는 숫자로 변환
    if (field === 'orderAmount') {
      value = value === '' ? 0 : parseInt(value, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // 에러 제거
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }

    if (apiError) {
      setApiError('');
    }
  };

  /**
   * 주문 생성 처리
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      const response = await orderApi.createOrder(formData);

      if (response.success && response.data) {
        // 주문 생성 성공 - 결제 페이지로 이동
        router.push(`/payments/${response.data.orderId}`);
      } else {
        setApiError(response.message || '주문 생성에 실패했습니다.');
      }
    } catch (error: any) {
      console.error('Create order error:', error);
      setApiError(
        error.response?.data?.message ||
          '주문 생성 중 오류가 발생했습니다. 다시 시도해주세요.'
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * 취소 처리
   */
  const handleCancel = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">새 주문 만들기</h1>
          <p className="mt-2 text-gray-600">
            상품 정보를 입력하고 주문을 생성하세요
          </p>
        </div>

        {/* 주문 생성 폼 */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit}>
            {/* API 에러 메시지 */}
            {apiError && (
              <div
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm"
                role="alert"
              >
                {apiError}
              </div>
            )}

            {/* 상품명 */}
            <Input
              type="text"
              label="상품명"
              value={formData.productName}
              onChange={handleChange('productName')}
              error={errors.productName}
              placeholder="상품명을 입력하세요 (2자 이상)"
              required
            />

            {/* 주문 금액 */}
            <Input
              type="number"
              label="주문 금액 (원)"
              value={formData.orderAmount === 0 ? '' : String(formData.orderAmount)}
              onChange={handleChange('orderAmount')}
              error={errors.orderAmount}
              placeholder="주문 금액을 입력하세요 (최소 100원)"
              required
            />

            {/* 버튼 그룹 */}
            <div className="flex space-x-4 mt-6">
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                disabled={loading}
                fullWidth
              >
                주문하기
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
                disabled={loading}
                fullWidth
              >
                취소
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
