import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '@/stores/userStore';
import { getProfile } from '@/apis/userApi';
import mohaLogo from '../../assets/mohaLogo.png';
import wait from '../../assets/메인모하.png';
import { useConfirm } from "../../components/common/ConfirmContext";

export default function GoogleLogin() {
  const navigate = useNavigate();
  const { setLogin, prevPath } = useUserStore();
  const { alert, toast } = useConfirm();

  useEffect(() => {
    const fetchProfileAndLogin = async () => {
      try {
        const res = await getProfile();
        if (res.data?.success) {
          // 일반 로그인과 동일한 구조로 처리
          const user = res.data.data;
          setLogin({
            nickname: user.nickname,
            provider: user.type,
          });
          
          // 일반 로그인과 동일하게 완료 메시지 표시 후 메인으로 이동
          // await alert("로그인이 완료되었습니다!");
          toast(undefined, "로그인이 완료되었습니다.", 2500);
          navigate("/", { replace: true });
        } else {
          await alert("구글 로그인에 실패했습니다. 다시 시도해주세요.");
          navigate('/login', { replace: true });
        }
      } catch (error) {
        // console.error("Error during Google login process:", error);
        await alert("로그인 중 오류가 발생했습니다.");
        navigate('/login', { replace: true });
      }
    };

    fetchProfileAndLogin();
  }, [navigate, setLogin, prevPath]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      {/* 로고 */}
      <div className="flex justify-center mb-12">
        <img
          src={mohaLogo}
          alt="구글 로그인"
          className="w-48"
        />
      </div>
      <div className="flex justify-center mb-12">
        <img
          src={wait}
          alt="로그인 중..."
          className="w-48"
        />
      </div>
      <p className="text-lg text-gray-600">로그인 중입니다. 잠시만 기다려주세요...</p>
    </div>
  );
}
