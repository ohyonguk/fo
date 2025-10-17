'use client';

import React from 'react';

/**
 * Pagination 컴포넌트 Props 인터페이스
 */
interface PaginationProps {
  /** 현재 페이지 (0부터 시작) */
  currentPage: number;
  /** 전체 페이지 수 */
  totalPages: number;
  /** 페이지 변경 핸들러 */
  onPageChange: (page: number) => void;
}

/**
 * 페이지네이션 컴포넌트
 *
 * 페이지 이동을 위한 UI 제공
 */
const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  // 페이지가 1개 이하면 렌더링하지 않음
  if (totalPages <= 1) {
    return null;
  }

  // 이전 페이지로 이동
  const goToPrevious = () => {
    if (currentPage > 0) {
      onPageChange(currentPage - 1);
    }
  };

  // 다음 페이지로 이동
  const goToNext = () => {
    if (currentPage < totalPages - 1) {
      onPageChange(currentPage + 1);
    }
  };

  // 표시할 페이지 번호 계산 (현재 페이지 기준 앞뒤 2개씩)
  const getPageNumbers = (): number[] => {
    const pages: number[] = [];
    const start = Math.max(0, currentPage - 2);
    const end = Math.min(totalPages - 1, currentPage + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-6">
      {/* 이전 버튼 */}
      <button
        onClick={goToPrevious}
        disabled={currentPage === 0}
        className={`
          px-3 py-1 rounded border
          ${
            currentPage === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
          }
        `}
        aria-label="이전 페이지"
      >
        이전
      </button>

      {/* 페이지 번호 */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`
            px-3 py-1 rounded border min-w-[2.5rem]
            ${
              page === currentPage
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
            }
          `}
          aria-label={`${page + 1}페이지`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page + 1}
        </button>
      ))}

      {/* 다음 버튼 */}
      <button
        onClick={goToNext}
        disabled={currentPage >= totalPages - 1}
        className={`
          px-3 py-1 rounded border
          ${
            currentPage >= totalPages - 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
          }
        `}
        aria-label="다음 페이지"
      >
        다음
      </button>
    </div>
  );
};

export default Pagination;
