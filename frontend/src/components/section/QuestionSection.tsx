// frontend/src/components/section/QuestionSection.tsx

interface QuestionSectionProps {
  question: string;
  characterImage?: string;
  className?: string;
}

/**
 * 캐릭터와 말풍선이 있는 질문 섹션 컴포넌트
 * 
 * @description
 * 취향 검사 질문을 캐릭터의 말풍선 형태로 표시하는 섹션입니다.
 * 캐릭터 이미지와 함께 친근하고 재미있는 느낌의 질문 UI를 제공합니다.
 * 
 * @features
 * - 캐릭터 이미지 표시
 * - 말풍선 형태의 질문 텍스트
 * - 반응형 레이아웃
 * 
 * @param {string} question - 표시할 질문 텍스트
 * @param {string} [characterImage] - 캐릭터 이미지 경로 (기본값: 모하 캐릭터)
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 질문 섹션 컴포넌트
 */
export default function QuestionSection({ 
  question, 
  characterImage = '/src/assets/test-result-img/괴짜모하.png',
  className = '' 
}: QuestionSectionProps) {
  return (
    <div className={`flex items-start space-x-4 mb-8 ${className}`}>

      {/* TODO : 이미지 및 말풍선 배치 변경 */}
      {/* 캐릭터 이미지 */}
      <div className="flex-shrink-0">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full overflow-hidden shadow-lg">
          <img
            src={characterImage}
            alt="모하 캐릭터"
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              // 이미지 로드 실패 시 기본 이모지 표시
              (e.currentTarget as HTMLImageElement).style.display = 'none';
              (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
            }}
          />
          {/* 이미지 로드 실패 시 대체 이모지 */}
          <div className="w-full h-full flex items-center justify-center text-2xl hidden">
            🎬
          </div>
        </div>
      </div>

      {/* 말풍선 */}
      <div className="flex-1 relative">
        <div className="bg-white border-2 border-gray-200 rounded-2xl px-6 py-4 shadow-lg relative">
          {/* 말풍선 꼬리 */}
          <div className="absolute -left-2 top-6 w-0 h-0 border-t-[12px] border-b-[12px] border-r-[12px] border-t-transparent border-b-transparent border-r-gray-200"></div>
          <div className="absolute -left-1 top-6 w-0 h-0 border-t-[10px] border-b-[10px] border-r-[10px] border-t-transparent border-b-transparent border-r-white"></div>
          
          {/* 질문 텍스트 */}
          <h2 className="text-xl font-bold text-gray-900 leading-relaxed">
            {question}
          </h2>
        </div>
      </div>
    </div>
  );
}
