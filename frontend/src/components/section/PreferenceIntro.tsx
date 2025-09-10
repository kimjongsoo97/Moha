// frontend/src/components/container/PreferenceIntro.tsx

export default function PreferenceIntro() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        영화 취향 테스트
      </h1>
      <p className="text-gray-600 mb-8 leading-relaxed">
        간단한 질문들을 통해<br />
        당신만의 영화 취향을 알아보세요!<br />
        <span className="text-sm text-gray-500">약 2분 소요</span>
      </p>
      
      <p className="text-lg font-medium text-gray-800 mb-8">
        취향 테스트
      </p>
    </div>
  );
}