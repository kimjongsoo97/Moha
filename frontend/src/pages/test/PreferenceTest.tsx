// frontend/src/pages/test/PreferenceTest.tsx

import { useState } from 'react';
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
      <div className="min-h-screen bg-white">
        <div className="max-w-md mx-auto px-6 py-8">

          <div className="relative mb-16">
            {/* 뒤로가기 버튼 */}
            <div className="absolute -top-3 -left-2 z-10">
              <BackButton onClick={handleGoBack} position="inline" showText={true} className="bg-transparent -mx-3"/>
            </div>

            {/* 질문 개수 표시 */}
            <ProgressBar current={currentQuestion} total={TEST_QUESTIONS.length} />
          </div>

          {/* Question */}
          <div className="mb-8">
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
