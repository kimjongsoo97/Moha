// frontend/src/components/section/QuestionSection.tsx
import QuestionMoha from '../../assets/질문모하.png'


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
  characterImage = "/src/assets/test-result-img/괴짜모하.png",
  className = "",
}: QuestionSectionProps) {

return (
  <div className={`flex flex-col items-center ${className}`}>
    {/* 말풍선 */}
    <div className="relative mb-8 w-[90%] sm:w-[70%] max-w-xl">
      <div className="bg-question text-gray-900 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 shadow-lg text-center">
        <h2 className="text-base sm:text-lg md:text-xl leading-relaxed">
          {question}
        </h2>
      </div>

      {/* 커진 말풍선 꼬리 (모양 유지, 반응형 적용) */}
      <div
        className="
          absolute
          -bottom-5 sm:-bottom-8         /* 꼬리 높이 반응형 */
          left-1/2
          -translate-x-1/2
          w-16 sm:w-20 h-8 sm:h-10      /* 꼬리 크기 반응형 */
          bg-question
          [clip-path:polygon(70%_0%,100%_0%,50%_100%)]
          
        "
      />
    </div>

    {/* 캐릭터 & 아이콘 */}
    <div className="relative items-center justify-center mb-8">
      <img src={QuestionMoha} alt={question}/>
      <p>질문별 이미지 바뀌면 수정 예정</p>
      </div>
  </div>
);

}