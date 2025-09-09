// frontend/src/pages/test/PreferenceTest.tsx

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import ProgressBar from '../../components/section/ProgressBar';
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
          <ProgressBar current={currentQuestion} total={TEST_QUESTIONS.length} />

          {/* Question */}
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-8 leading-relaxed">
              {TEST_QUESTIONS[currentQuestion].question}
            </h2>
            
            <div className="space-y-4 mb-8">
              <button
                onClick={() => handleAnswer('A')}
                className="w-full bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 text-gray-900 py-6 px-6 rounded-lg text-left transition-colors cursor-pointer"
              >
                <div className="font-medium">
                  {TEST_QUESTIONS[currentQuestion].optionA}
                </div>
              </button>
              
              <button
                onClick={() => handleAnswer('B')}
                className="w-full bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 text-gray-900 py-6 px-6 rounded-lg text-left transition-colors cursor-pointer"
              >
                <div className="font-medium">
                  {TEST_QUESTIONS[currentQuestion].optionB}
                </div>
              </button>
            </div>

            {/* 뒤로가기 버튼 - 선택지 아래로 이동하고 더 작게 */}
            <button
              onClick={handleGoBack}
              className="flex items-center justify-center mx-auto text-gray-500 hover:text-gray-700 cursor-pointer text-sm"
            >
              <i className="ri-arrow-left-line text-lg mr-1"></i>
              <span>뒤로가기</span>
            </button>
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
