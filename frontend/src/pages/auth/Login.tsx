
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert('이메일과 비밀번호를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    
    // 로그인 시뮬레이션
    setTimeout(() => {
      setIsLoading(false);
      alert('로그인이 완료되었습니다!');
      navigate('/');
    }, 1500);
  };

  const handleGoogleLogin = () => {
    alert('Google 로그인 기능을 준비 중입니다.');
  };

  const handleSignUp = () => {
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-md mx-auto px-6 py-12">
        {/* 로고 */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900" style={{ fontFamily: 'Pacifico, serif' }}>
            LOGO
          </h1>
        </div>

        {/* 로그인 폼 */}
        <form onSubmit={handleLogin} className="space-y-4 mb-8">
          {/* 이메일 입력 */}
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일"
              className="w-full px-6 py-4 bg-red-200 border-2 border-red-300 rounded-full text-gray-800 placeholder-gray-600 focus:outline-none focus:border-red-400 transition-colors"
              required
            />
          </div>

          {/* 비밀번호 입력 */}
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호"
              className="w-full px-6 py-4 bg-red-200 border-2 border-red-300 rounded-full text-gray-800 placeholder-gray-600 focus:outline-none focus:border-red-400 transition-colors"
              required
            />
          </div>

          {/* 로그인 버튼 */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-6 rounded-full transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mr-2"></div>
                로그인 중...
              </div>
            ) : (
              '로그인'
            )}
          </button>
        </form>

        {/* 소셜 로그인 버튼들 */}
        <div className="space-y-3 mb-8">
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            Google 로그인
          </button>

          <button
            onClick={handleSignUp}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-full transition-colors whitespace-nowrap cursor-pointer"
          >
            회원가입
          </button>
        </div>

        {/* 추가 링크들 */}
        <div className="text-center space-y-3">
          <button
            onClick={() => alert('비밀번호 찾기 기능을 준비 중입니다.')}
            className="text-gray-600 hover:text-gray-800 text-sm cursor-pointer"
          >
            비밀번호를 잊으셨나요?
          </button>
          <div className="text-gray-500 text-xs">
            <p>계정이 없으신가요? 
              <button 
                onClick={handleSignUp}
                className="text-blue-600 hover:text-blue-800 ml-1 cursor-pointer"
              >
                회원가입하기
              </button>
            </p>
          </div>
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
