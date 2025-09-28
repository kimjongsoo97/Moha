// frontend/src/pages/test/PreferenceTest.tsx

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProgressBar from '../../components/section/ProgressBar';
import AnswerButtonSection from '../../components/section/AnswerButtonSection';
import QuestionSection from '../../components/section/QuestionSection';
import BackButton from '../../components/common/BackButton';
import { TEST_QUESTIONS } from '../../constants/TestQuestions';
import type { OnboardingStatus } from '@/apis/testApi';

export default function PreferenceTestPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // 👇 preview 단계에서 status를 받아왔다고 가정
  const status = (location.state?.status as OnboardingStatus) || undefined;

  const [currentStep, setCurrentStep] = useState<'start' | 'quiz'>('quiz');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  // 모바일에서 포커스 문제 해결을 위한 useEffect
  useEffect(() => {
    // 질문이 바뀔 때마다 포커스 해제
    if (document.activeElement && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [currentQuestion]);

  const handleAnswer = (answer: 'A' | 'B') => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < TEST_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // 마지막 질문 완료 시 결과 페이지로 리다이렉트
      navigate('/test/result', { 
        state: { 
          answers: newAnswers,
          status
        }
      });
    }
  };

  const handleGoBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    } else {
      navigate('/test/preview');
    }
  };

  // Quiz Page
  if (currentStep === 'quiz') {
    return (
      <div className="w-full">
        <div className="w-full mx-auto px-6 py-8">

          <div className="w-full mb-6">
            {/* 상단 헤더: 왼쪽 이전질문으로 / 오른쪽 진행 개수 */}
            <div className="w-full flex items-center justify-between mb-4 pt-4 -mx-2">
              <BackButton 
                onClick={handleGoBack} 
                position="inline" 
                showText={true}
                text={currentQuestion === 0 ? "뒤로가기" : "이전질문으로"}
                responsive
                className="bg-transparent -ml-1"
              />
              <div className="flex items-center justify-center min-h-[clamp(46px,9.6vw,62px)] px-[clamp(16px,4vw,28px)] -mr-1">
                <span className="text-gray-600 text-[clamp(18px,4vw,26px)] font-medium leading-none">{currentQuestion + 1} / {TEST_QUESTIONS.length}</span>
              </div>
            </div>

            {/* 진행 바 (상단 카운터는 숨김) */}
            <ProgressBar current={currentQuestion} total={TEST_QUESTIONS.length} showNumbers={false} />
          </div>

          {/* Question */}
          <div className="w-full mb-8">
            <QuestionSection 
              question={TEST_QUESTIONS[currentQuestion].question}
              questionIndex={currentQuestion}
            />
            
            {/* 질문 선택지 */}
            <AnswerButtonSection
              optionA={TEST_QUESTIONS[currentQuestion].optionA}
              optionB={TEST_QUESTIONS[currentQuestion].optionB}
              onAnswerA={() => handleAnswer('A')}
              onAnswerB={() => handleAnswer('B')}
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
