// frontend/src/pages/test/PreferenceTestPreview.tsx

import { useNavigate } from 'react-router-dom';
import PreferenceIntro from '../../components/section/PreferenceIntro';

export default function PreferenceTestPage() {
  const navigate = useNavigate();

  const handleStartTest = () => {
    navigate('/test/question');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto px-6 py-12">
        <div className="text-center">
          <PreferenceIntro />
          <button
            onClick={handleStartTest}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
          >
            테스트 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}