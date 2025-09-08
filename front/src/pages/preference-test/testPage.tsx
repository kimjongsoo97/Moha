
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';

interface Question {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
}

export default function PreferenceTestPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState<'start' | 'quiz'>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions: Question[] = [
    {
      id: 1,
      question: "영화를 볼 때 가장 중요하게 생각하는 것은?",
      optionA: "스토리와 감정",
      optionB: "액션과 스릴"
    },
    {
      id: 2,
      question: "선호하는 영화 장르는?",
      optionA: "로맨스/드라마",
      optionB: "액션/어드벤처"
    },
    {
      id: 3,
      question: "영화의 엔딩은 어떤 것을 선호하나요?",
      optionA: "감동적인 해피엔딩",
      optionB: "반전이 있는 엔딩"
    },
    {
      id: 4,
      question: "영화를 보는 이유는?",
      optionA: "감정적 위로를 받기 위해",
      optionB: "스트레스를 해소하기 위해"
    },
    {
      id: 5,
      question: "선호하는 영화 분위기는?",
      optionA: "따뜻하고 잔잔한",
      optionB: "긴장감 넘치는"
    },
    {
      id: 6,
      question: "영화 속 주인공으로 선호하는 캐릭터는?",
      optionA: "평범하지만 진실한 사람",
      optionB: "능력있고 카리스마 있는 사람"
    },
    {
      id: 7,
      question: "영화의 배경으로 선호하는 곳은?",
      optionA: "일상적인 현실 공간",
      optionB: "판타지적인 상상 공간"
    },
    {
      id: 8,
      question: "영화를 보며 느끼고 싶은 감정은?",
      optionA: "따뜻함과 공감",
      optionB: "흥미진진함과 긴장감"
    },
    {
      id: 9,
      question: "선호하는 영화의 템포는?",
      optionA: "차분하고 서정적인",
      optionB: "빠르고 역동적인"
    },
    {
      id: 10,
      question: "영화 감상 후 남고 싶은 여운은?",
      optionA: "마음이 따뜻해지는 느낌",
      optionB: "짜릿하고 시원한 느낌"
    }
  ];

  const handleAnswer = (answer: 'A' | 'B') => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // 마지막 질문 완료 시 결과 페이지로 리다이렉트
      navigate('/preference-test/result', { 
        state: { answers: newAnswers }
      });
    }
  };

  const handleStartTest = () => {
    setCurrentStep('quiz');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleGoBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    } else {
      setCurrentStep('start');
    }
  };

  // Start Page
  if (currentStep === 'start') {
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-md mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              영화 취향 테스트
            </h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              간단한 질문들을 통해<br />
              당신만의 영화 취향을 알아보세요!<br />
              <span className="text-sm text-gray-500">약 2분 소요</span>
            </p>
            
            <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mx-auto mb-8 overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=Movie%20preference%20test%20illustration%20with%20colorful%20film%20reels%20and%20cinema%20elements%2C%20showing%20personality%20analysis%20concept%20with%20friendly%20cartoon%20style%20design%20and%20bright%20engaging%20colors&width=128&height=128&seq=test_start&orientation=squarish"
                alt="취향 테스트"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <button
              onClick={handleStartTest}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
            >
              테스트 시작하기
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

  // Quiz Page
  if (currentStep === 'quiz') {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-md mx-auto px-6 py-8">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                {currentQuestion + 1} / {questions.length}
              </span>
              <span className="text-sm text-gray-600">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-8 leading-relaxed">
              {questions[currentQuestion].question}
            </h2>
            
            <div className="space-y-4 mb-8">
              <button
                onClick={() => handleAnswer('A')}
                className="w-full bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 text-gray-900 py-6 px-6 rounded-lg text-left transition-colors cursor-pointer"
              >
                <div className="font-medium">
                  {questions[currentQuestion].optionA}
                </div>
              </button>
              
              <button
                onClick={() => handleAnswer('B')}
                className="w-full bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 text-gray-900 py-6 px-6 rounded-lg text-left transition-colors cursor-pointer"
              >
                <div className="font-medium">
                  {questions[currentQuestion].optionB}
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
