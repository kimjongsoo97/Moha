import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  onClick?: () => void;
  className?: string;
  showText?: boolean;
  text?: string;
  position?: 'fixed' | 'inline';
  /** 화면 크기에 따라 버튼/아이콘 크기를 자동 조절 */
  responsive?: boolean;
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
  text = '이전질문으로',
  position = 'fixed',
  responsive = false
}: BackButtonProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(-1);
    }
  };

  const baseClasses = showText ? "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer z-[100] transition-colors bg-white/10 hover:bg-white/20" : "w-12 h-12 rounded-full flex items-center justify-center cursor-pointer z-[100] transition-colors bg-white/10 hover:bg-white/20";
  const positionClasses = position === 'fixed' ? 'fixed top-4 left-4' : (showText ? 'flex items-center justify-center text-gray-500 hover:text-gray-700 text-sm relative z-[100]' : 'inline-flex items-center justify-center text-gray-500 hover:text-gray-700 text-sm min-w-[48px] min-h-[48px] relative z-[100] bg-white/10 hover:bg-white/20 rounded-full');
  
  // responsive가 활성화되면 기본 스타일을 덮어쓰지 않도록 조건부 적용
  const textClasses = showText && !responsive ? 'px-3 py-2 rounded-lg bg-gray-50 ' : (showText ? 'rounded-lg bg-gray-50 ' : '');
  const iconClasses = !responsive ? (showText ? 'text-xl mr-1' : 'text-custom-darkgray text-3xl') : (showText ? 'mr-1' : 'text-custom-darkgray');

  // responsive 모드일 때 추가되는 클래스 (기존 동작은 그대로 유지)
  const responsiveContainerClasses = (() => {
    if (!responsive) return '';
    if (position === 'fixed') {
      return showText ? 'w-[clamp(40px,8vw,64px)] h-[clamp(40px,8vw,64px)]' : 'w-[clamp(48px,10vw,72px)] h-[clamp(48px,10vw,72px)]';
    }
    // inline 모드
    return showText
      ? 'px-[clamp(16px,4vw,28px)] py-[clamp(10px,2.8vw,18px)] text-[clamp(18px,4vw,26px)]'
      : 'w-[clamp(44px,9vw,60px)] h-[clamp(44px,9vw,60px)]';
  })();

  const responsiveIconClasses = responsive
    ? (showText ? 'text-[clamp(24px,5vw,34px)]' : 'text-[clamp(22px,5.5vw,34px)]')
    : '';

  return (
    <button
      onClick={handleBack}
      className={`${position === 'fixed' ? baseClasses : positionClasses} ${textClasses} ${className} ${responsiveContainerClasses} min-w-0`}
      aria-label="이전질문으로"
      style={{ touchAction: 'manipulation' }}
    >
      <i className={`ri-arrow-left-s-line ${iconClasses} ${responsiveIconClasses} pointer-events-none`}></i>
      {showText && <span className="pointer-events-none">{text}</span>}
    </button>
  );
}