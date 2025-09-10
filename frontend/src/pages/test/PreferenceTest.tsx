// frontend/src/pages/test/PreferenceTest.tsx

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import ProgressBar from '../../components/section/ProgressBar';
import AnswerButtonSection from '../../components/section/AnswerButtonSection';
import QuestionSection from '../../components/section/QuestionSection';
import BackButton from '../../components/common/BackButton';
import { TEST_QUESTIONS } from '../../constants/TestQuestions';


export default function PreferenceTestPage() {

  const navigate = useNavigate();
  const location = useLocation();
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
        state: { answers: newAnswers }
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
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-md mx-auto px-6 py-8">

          {/* 질문 개수 표시 */}
          <ProgressBar current={currentQuestion} total={TEST_QUESTIONS.length} />

          {/* Question */}
          <div className="mb-8">
            <QuestionSection 
              question={TEST_QUESTIONS[currentQuestion].question}
            />
            
            {/* 질문 선택지 */}
            <AnswerButtonSection
              optionA={TEST_QUESTIONS[currentQuestion].optionA}
              optionB={TEST_QUESTIONS[currentQuestion].optionB}
              onAnswerA={() => handleAnswer('A')}
              onAnswerB={() => handleAnswer('B')}
            />

            {/* 뒤로가기 버튼 */}
            <BackButton onClick={handleGoBack} showText={true} position="inline"/>
          </div>
        </div>

        <Footer />
        <BottomNavigation 
          currentPath={location.pathname} 
          onNavigate={(path) => navigate(path)} 
        />
      </div>
    );
  }

  return null;
}
