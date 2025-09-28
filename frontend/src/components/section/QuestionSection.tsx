// frontend/src/components/section/QuestionSection.tsx
import QuestionMoha1 from "../../assets/test-questions/질문모하1.png";
import QuestionMoha2 from "../../assets/test-questions/질문모하2.png";
import QuestionMoha3 from "../../assets/test-questions/질문모하3.png";
import QuestionMoha4 from "../../assets/test-questions/질문모하4.png";
import QuestionMoha5 from "../../assets/test-questions/질문모하5.png";
import QuestionMoha6 from "../../assets/test-questions/질문모하6.png";
import QuestionMoha7 from "../../assets/test-questions/질문모하7.png";
import QuestionMoha8 from "../../assets/test-questions/질문모하8.png";
import QuestionMoha9 from "../../assets/test-questions/질문모하9.png";
import QuestionMoha10 from "../../assets/test-questions/질문모하10.png";
import QuestionMoha11 from "../../assets/test-questions/질문모하11.png";
import QuestionMoha12 from "../../assets/test-questions/질문모하12.png";

const questionImages = [
  QuestionMoha1,
  QuestionMoha2,
  QuestionMoha3,
  QuestionMoha4,
  QuestionMoha5,
  QuestionMoha6,
  QuestionMoha7,
  QuestionMoha8,
  QuestionMoha9,
  QuestionMoha10,
  QuestionMoha11,
  QuestionMoha12,
];

interface QuestionSectionProps {
  question: string;
  questionIndex: number;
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
 * - 질문 번호에 따른 동적 캐릭터 이미지 표시
 * - 말풍선 형태의 질문 텍스트
 * - 반응형 레이아웃
 *
 * @param {string} question - 표시할 질문 텍스트
 * @param {number} questionIndex - 현재 질문 번호 (0부터 시작)
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 질문 섹션 컴포넌트
 */
export default function QuestionSection({
  question,
  questionIndex,
  className = "",
}: QuestionSectionProps) {
  const characterImage = questionImages[questionIndex] || questionImages[0];

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* 말풍선 */}
      <div className="relative mb-8 w-full max-w-4xl">
        <div
          className="flex items-center justify-center bg-question h-[120px] 
                text-gray-900 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 
                shadow-lg text-center"
        >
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
      <div className="relative w-full flex items-center justify-center mb-8">
        <img className="w-full max-w-[500px] max-w-4xl h-auto" src={characterImage} alt={question} />
      </div>
    </div>
  );
}
