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
        <div className="flex justify-center items-center h-screen bg-gray-700 text-white">
            <div className="bg-black p-8 rounded-2xl border border-white text-center min-w-[300px] shadow-lg">
                <div className="text-2xl font-bold mb-4 animate-pulse">
                    Google 로그인 처리 중...
                </div>
                <div className="text-base opacity-80">잠시만 기다려주세요</div>
            </div>
        </div>
  );
}
