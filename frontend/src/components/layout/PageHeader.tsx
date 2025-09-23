import React from "react";
import BackButton from "../common/BackButton";

interface PageHeaderProps {
  title: string;
  onBackClick?: () => void;
  className?: string;
  rightContent?: React.ReactNode;
  isBgVisible?: boolean;
  showBackButton?: boolean;
}

/**
 * 페이지 상단 헤더 컴포넌트
 *
 * @description
 * 60px 높이의 고정 헤더로 좌측에 백버튼, 중앙에 페이지 타이틀, 우측에 추가 컨텐츠를 배치합니다.
 *
 * @param {string} title - 페이지 제목
 * @param {function} [onBackClick] - 백버튼 클릭 핸들러
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @param {React.ReactNode} [rightContent] - 헤더 우측에 표시할 컨텐츠
 * @returns {JSX.Element} 페이지 헤더 컴포넌트
 */
export default function PageHeader({ title, onBackClick, className = "", rightContent, isBgVisible = true, showBackButton = true }: PageHeaderProps) {
  const iconOverride = !isBgVisible ? "[&_.ri-arrow-left-s-line]:!text-white [&_.ri-bookmark-line]:!text-white [&_.ri-bookmark-fill]:!text-white" : "";
  const hoverBgForButtons = isBgVisible ? "[&_*:where(button):hover]:text-grayscale-50" : "";

  return (
    <header className={`fixed top-0 left-0 right-0 h-[60px] z-50 ${className}`}>
      <div
        className={[
          "max-w-2xl mx-auto px-4 h-full flex items-center justify-between relative border-gray-200",
          hoverBgForButtons,
          isBgVisible ? "bg-white border-b" : "bg-transparent",
          iconOverride,
        ].join(" ")}
      >
        {/* 좌측 백버튼 */}
        {showBackButton && (
          <div className="flex items-center w-10">
            <BackButton onClick={onBackClick} position="inline" className="w-8 h-8 rounded-full transition-colors flex items-center justify-center" />
          </div>
        )}

        {/* 중앙 타이틀 */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-full px-12">
          <h1 className={`text-lg font-semibold ${isBgVisible ? "text-black-100" : "text-white"} truncate text-center`}>{title}</h1>
        </div>

        {/* 우측 컨텐츠 */}
        <div className="flex items-center justify-end w-10">{rightContent}</div>
      </div>
    </header>
  );
}
