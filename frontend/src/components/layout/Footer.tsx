
export default function Footer() {
  return (
    <footer className="bg-custom-lightgray py-8 px-4 mt-auto pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold mb-2">영화 추천 서비스</h3>
          <p className="text-gray-600 text-sm">당신만을 위한 개인화된 영화 추천</p>
        </div>
        <div className="text-center text-xs text-gray-500 space-y-1">
          <p>© 2024 Movie Recommendation Service</p>
          <p>개인정보처리방침 | 이용약관 | 고객센터</p>
        </div>
      </div>
    </footer>
  );
}
