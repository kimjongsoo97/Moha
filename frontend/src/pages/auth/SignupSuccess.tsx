import { useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";

export default function SignUpSuccessPage() {
  const navigate = useNavigate();

  const handleGoLogin = () => {
    navigate("/login");
  };

  return (
    <div className="w-full bg-white">
      <div className="max-w-md mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-screen">
        {/* 성공 아이콘 */}
        <div className="mb-12">
            <div className="w-32 h-32 flex items-center justify-center overflow-hidden">
          <img
            src="/src/assets/test-result-img/로맨스모하.png"
            alt="회원가입 완료"
            className="w-full h-full object-cover"
          />
        </div>
          
        </div>

        {/* 환영 메시지 */}
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold text-black mb-4">
            회원가입이 완료되었습니다!
          </h1>
          <p className="text-lg text-gray-600">
            이제 로그인 후 서비스를 이용할 수 있습니다.<br/>
            다양한 영화를 평가하고 친구들과의 궁합을 맞춰보세요!
          </p>
        </div>

        {/* 로그인 버튼 */}
        <div className="w-full">
          <Button
            onClick={handleGoLogin}
            text="로그인 하러가기"
            variant="primary"
            className="w-full py-4 px-6 rounded-full text-lg"
          />
        </div>
      </div>
    </div>
  );
}
