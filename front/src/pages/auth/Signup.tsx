import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';

export default function SignUpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: '',
    nickname: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email.trim() || !formData.password.trim() || !formData.nickname.trim()) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    if (formData.password.length < 6) {
      alert('비밀번호는 6자 이상이어야 합니다.');
      return;
    }

    setIsLoading(true);
    
    // 회원가입 시뮬레이션
    setTimeout(() => {
      setIsLoading(false);
      // 회원가입 완료 페이지로 리다이렉트
      navigate('/signup/success');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-md mx-auto px-6 py-16">
        {/* 로고 */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold text-black" style={{ fontFamily: 'Pacifico, serif' }}>
            LOGO
          </h1>
        </div>

        {/* 회원가입 폼 */}
        <form onSubmit={handleSignUp} className="space-y-6 mb-12">
          {/* 이메일 입력 */}
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="이메일"
              className="w-full px-8 py-6 bg-red-200 border-2 border-black rounded-full text-black placeholder-gray-700 text-lg focus:outline-none focus:border-gray-800 transition-colors"
              required
            />
          </div>

          {/* 닉네임 입력 */}
          <div>
            <input
              type="text"
              name="nickname"
              value={formData.nickname}
              onChange={handleInputChange}
              placeholder="닉네임 (랜덤생성?)"
              className="w-full px-8 py-6 bg-red-200 border-2 border-black rounded-full text-black placeholder-gray-700 text-lg focus:outline-none focus:border-gray-800 transition-colors"
              required
            />
          </div>

          {/* 비밀번호 입력 */}
          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="비밀번호"
              className="w-full px-8 py-6 bg-red-200 border-2 border-black rounded-full text-black placeholder-gray-700 text-lg focus:outline-none focus:border-gray-800 transition-colors"
              required
              minLength={6}
            />
          </div>

          {/* 비밀번호 확인 입력 */}
          <div>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="비밀번호 확인"
              className="w-full px-8 py-6 bg-red-200 border-2 border-black rounded-full text-black placeholder-gray-700 text-lg focus:outline-none focus:border-gray-800 transition-colors"
              required
            />
          </div>

          {/* 가입하기 버튼 */}
          <div className="pt-8">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-6 px-8 rounded-full text-xl border-2 border-black transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin mr-3"></div>
                  가입 중...
                </div>
              ) : (
                '가입하기'
              )}
            </button>
          </div>
        </form>

        {/* 이미 계정이 있는 경우 */}
        <div className="text-center">
          <p className="text-gray-700 text-lg">
            이미 계정이 있으신가요?
            <button 
              onClick={() => navigate('/login')}
              className="text-blue-600 hover:text-blue-800 ml-2 cursor-pointer font-medium underline"
            >
              로그인하기
            </button>
          </p>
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
