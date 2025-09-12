import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  onClick?: () => void;
  className?: string;
  showText?: boolean;
  text?: string;
  position?: 'fixed' | 'inline';
}

/**
 * 뒤로가기 기능을 제공하는 버튼 컴포넌트
 * 
 * @description
 * 기본적으로 브라우저 히스토리를 사용하여 이전 페이지로 이동하지만,
 * 커스텀 핸들러를 제공할 수 있습니다. 고정 위치와 인라인 위치를 모두 지원합니다.
 * 
 * @features
 * - 기본 브라우저 히스토리 뒤로가기 (navigate(-1))
 * - 커스텀 클릭 핸들러 지원
 * - 고정 위치(fixed) 또는 인라인 위치 선택 가능
 * - 텍스트 표시 옵션
 * - 반투명 배경과 호버 효과
 * - 접근성을 위한 aria-label 제공
 * 
 * @param {function} [onClick] - 커스텀 클릭 핸들러 (제공 시 기본 뒤로가기 대신 사용)
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @param {boolean} [showText=false] - 텍스트 표시 여부
 * @param {string} [text='뒤로가기'] - 표시할 텍스트
 * @param {'fixed' | 'inline'} [position='fixed'] - 버튼 위치 (고정/인라인)
 * @returns {JSX.Element} 뒤로가기 버튼 컴포넌트
 */
export default function BackButton({ 
  onClick, 
  className = '', 
  showText = false,
  text = '뒤로가기',
  position = 'fixed'
}: BackButtonProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(-1);
    }
  };

  const baseClasses = "w-10 h-10 bg-black/50 rounded-full flex items-center justify-center cursor-pointer z-50 hover:bg-black/70 transition-colors";
  const positionClasses = position === 'fixed' ? 'fixed top-4 left-4' : 'flex items-center justify-center text-gray-600 hover:text-gray-800';
  const textClasses = showText ? 'px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100' : '';
  const iconClasses = showText ? 'text-lg mr-1' : position === 'fixed' ? 'text-white text-lg' : 'text-gray-600 text-xl';

  return (
    <button
      onClick={handleBack}
      className={`${position === 'fixed' ? baseClasses : positionClasses} ${textClasses} ${className}`}
      aria-label="뒤로가기"
    >
      <i className={`ri-arrow-left-line ${iconClasses}`}></i>
      {showText && <span>{text}</span>}
    </button>
  );
}
