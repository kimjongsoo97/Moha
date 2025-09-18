// frontend/src/components/container/PreferenceIntro.tsx

import resultMoha from '../../assets/추천결과모하.png'

export default function PreferenceIntro() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-custom-red mb-4">
        영화 취향 테스트
      </h1>
      <p className="text-gray-600 mb-8 leading-relaxed">
        간단한 질문들을 통해<br />
        나의 영화 취향 유형 찾기<br />
      </p>
      
      <img
      src={resultMoha}
      alt="영화취향테스트 시작"
      className="mx-auto w-[80%] block max-w-lg"
      />
      <p>임시로 추천결과 모하로 넣어둠!!!</p>
    </div>
  );
}