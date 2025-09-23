import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from '@/stores/auth' // Zustand store

export default function GoogleOAuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore(); // Zustand store에서 login 액션 가져오기
  const isProcessing = useRef(false);

  useEffect(() => {
    const handleGoogleCallback = async () => {
      const queryParams = new URLSearchParams(location.search);
      const code = queryParams.get("code");
      const success = queryParams.get("success");
      const error = queryParams.get("error");

      if (error) {
        // console.error("Google OAuth error:", error);
        navigate("/?error=oauth_failed");
        return;
      }

      // 백엔드가 프론트로 리다이렉트만 한 경우(success=true) 즉시 메인으로
      if (success === 'true') {
        navigate('/');
        return;
      }

      if (!code) {
        // console.error("인증 코드가 없습니다.");
        navigate("/?error=no_code");
        return;
      }

      // 중복 실행 방지
      const processedCode = sessionStorage.getItem("processedOAuthCode");
      if (processedCode === code) {
        // console.log("이미 처리된 OAuth 코드입니다.");
        navigate("/");
        return;
      }
      if (isProcessing.current) return;

      isProcessing.current = true;
      sessionStorage.setItem("processedOAuthCode", code);

      try {
        // console.log("구글 로그인 콜백 처리 시작, 코드:", code);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/v1/oauth/google/login?code=${encodeURIComponent(code)}&redirect=false`,
          {
            method: "GET",
            credentials: "include", // JWT 쿠키 전달
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          // console.error("HTTP error!", response.status, errorText);
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const api = await response.json();
        // console.log("구글 로그인 성공:", api);

        if (!api?.success) {
          throw new Error(api?.message || "OAuth failed");
        }

        const payload = api?.data;
        const accessToken =
          payload?.token ||
          (response.headers.get("Authorization") || "").replace("Bearer ", "");

        if (accessToken) {
          sessionStorage.setItem("accessToken", accessToken);
        }

        if (payload?.userInfo) {
          localStorage.setItem("user", JSON.stringify(payload.userInfo));

          // Zustand 상태 업데이트
          login(payload.userInfo, { accessToken });
        }

        // 로그인 이후 리다이렉트 (항상 메인으로)
        navigate("/");
      } catch (err) {
        // console.error("구글 로그인 실패:", err);
        navigate("/?error=login_failed");
      } finally {
        isProcessing.current = false;
      }
    };

    handleGoogleCallback();
  }, [location.search, navigate, login]);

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