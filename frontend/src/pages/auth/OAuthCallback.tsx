import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function GoogleOAuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const isProcessing = useRef(false);

  useEffect(() => {
    const handleGoogleCallback = async () => {
      const queryParams = new URLSearchParams(location.search);
      const code = queryParams.get("code");
      const success = queryParams.get("success");
      const error = queryParams.get("error");

      if (error) {
        navigate("/?error=oauth_failed");
        return;
      }

      // 서버에서 프론트로 바로 success=true로 보낸 경우
      if (success === "true") {
        navigate("/googlelogin");
        return;
      }

      if (!code) {
        navigate("/?error=no_code");
        return;
      }

      // 중복 실행 방지
      const processedCode = sessionStorage.getItem("processedOAuthCode");
      if (processedCode === code || isProcessing.current) {
        navigate("/");
        return;
      }

      isProcessing.current = true;
      sessionStorage.setItem("processedOAuthCode", code);

      try {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/v1/oauth/google/login?code=${encodeURIComponent(
                code
            )}&redirect=false`,
            {
              method: "GET",
              credentials: "include", // ✅ JWT 쿠키 전달
            }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const api = await response.json();

        if (!api?.success) {
          throw new Error(api?.message || "OAuth failed");
        }

        // ✅ 성공시 바로 GoogleLogin 페이지로 이동하여 프로필 정보 로드
        navigate("/googlelogin");
      } catch (err) {
        navigate("/?error=login_failed");
      } finally {
        isProcessing.current = false;
      }
    };

    handleGoogleCallback();
  }, [location.search, navigate]);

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
