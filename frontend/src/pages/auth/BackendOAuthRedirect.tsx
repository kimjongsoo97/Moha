import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BackendOAuthRedirect() {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const success = queryParams.get("success");
        const error = queryParams.get("error");

        console.log("🔄 백엔드 OAuth 리다이렉트 처리", { success, error });

        if (error) {
            console.error("❌ OAuth 에러:", error);
            navigate("/?error=oauth_failed", { replace: true });
            return;
        }

        if (success === "true") {
            console.log("✅ OAuth 성공, GoogleLogin 페이지로 이동");
            navigate("/googlelogin", { replace: true });
            return;
        }

        // 기본적으로 로그인 페이지로
        console.warn("⚠️ 예상치 못한 OAuth 콜백, 로그인 페이지로 이동");
        navigate("/login", { replace: true });
    }, [navigate, location.search]);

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
