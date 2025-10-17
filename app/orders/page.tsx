'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/common/Button';
import OrderCard from '@/components/order/OrderCard';
import Pagination from '@/components/common/Pagination';
import { orderApi } from '@/lib/api/order';
import { OrderResponse } from '@/types/order';

/**
 * 주문 목록 페이지
 */
export default function OrdersPage() {
  const router = useRouter();

  // 주문 목록
  const [orders, setOrders] = useState<OrderResponse[]>([]);

  // 페이징 정보
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState<string>('');

  /**
   * 주문 목록 조회
   */
  const fetchOrders = async (page: number) => {
    setLoading(true);
    setError('');

    try {
      const response = await orderApi.getOrders(page, 10);

      if (response.success && response.data) {
        setOrders(response.data.orders);
        setCurrentPage(response.data.currentPage);
        setTotalPages(response.data.totalPages);
        setTotalElements(response.data.totalElements);
      } else {
        setError(response.message || '주문 목록을 불러오는데 실패했습니다.');
      }
    } catch (err: any) {
      console.error('Fetch orders error:', err);
      setError(
        err.response?.data?.message ||
          '주문 목록을 불러오는 중 오류가 발생했습니다.'
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * 페이지 변경 핸들러
   */
  const handlePageChange = (page: number) => {
    fetchOrders(page);
  };

  /**
   * 컴포넌트 마운트 시 주문 목록 조회
   */
  useEffect(() => {
    fetchOrders(0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">주문 내역</h1>
            <p className="mt-2 text-gray-600">
              전체 {totalElements}개의 주문
            </p>
          </div>
          <Link href="/orders/new">
            <Button variant="primary">새 주문 만들기</Button>
          </Link>
        </div>

        {/* 로딩 상태 */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">주문 목록을 불러오는 중...</p>
          </div>
        )}

        {/* 에러 상태 */}
        {error && !loading && (
          <div
            className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* 주문 목록 */}
        {!loading && !error && orders.length > 0 && (
          <>
            <div>
              {orders.map((order) => (
                <OrderCard key={order.orderId} order={order} />
              ))}
            </div>

            {/* 페이지네이션 */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {/* 빈 상태 */}
        {!loading && !error && orders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              주문 내역이 없습니다
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              첫 주문을 만들어보세요!
            </p>
            <div className="mt-6">
              <Link href="/orders/new">
                <Button variant="primary">새 주문 만들기</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
