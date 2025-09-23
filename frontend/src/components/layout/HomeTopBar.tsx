// src/components/layout/HomeTopBar.tsx
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUserStore } from "@/stores/userStore";
import { logout as requestLogout } from "@/apis/authApi"; // 네 프로젝트 경로 유지
import logo from "@/assets/moha_logo_color.png";

export default function HomeTopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLogin, user, setPrevPath, logout: clearStore } = useUserStore();

  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 바깥 클릭/ESC로 닫기
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleLogoClick = () => navigate("/");
  const handleLoginClick = () => {
    setPrevPath(location.pathname || "/");
    navigate("/login");
  };

  const goMyMovies = () => {
    setOpen(false);
    navigate("/mypage/wishlist");
  };
  const goEditInfo = () => {
    setOpen(false);
    navigate("/myPage/edit");
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setOpen(false);
    setLoggingOut(true);
    try {
      await requestLogout();  // 1) 서버 로그아웃 호출
    } catch (e) {
      // console.error("logout failed:", e); // 실패해도
    } finally {
      clearStore();           // 2) 전역 상태 초기화: isLogin=false, user=null
      setLoggingOut(false);
      navigate("/");          // 3) 리다이렉트 (필요시 경로 변경)
    }
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 lg:shadow-[0_1px_0_0_rgba(0,0,0,0.03)]">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        {/* 로고 */}
        <button onClick={handleLogoClick} className="flex items-center gap-2" aria-label="홈으로 이동">
          <img src={logo} alt="모하 로고" className="h-6 md:h-7 lg:h-8 w-auto" />
        </button>

        {/* 우측: 로그인 버튼 or 닉네임 + 드롭다운 */}
        {isLogin && user?.nickname ? (
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setOpen(v => !v)}
              className="text-[#888888] text-sm md:text-[15px] lg:text-base max-w-[60vw] md:max-w-[40vw] lg:max-w-[24rem] truncate hover:underline"
              aria-haspopup="menu"
              aria-expanded={open}
              aria-controls="topbar-user-menu"
              title={user.nickname}
            >
              {user.nickname}님
            </button>

            {open && (
              <div
                id="topbar-user-menu"
                role="menu"
                className="absolute right-0 mt-2 w-[11.75rem] sm:w-[12.25rem] md:w-[12.75rem] lg:w-[13.25rem]
                    rounded-xl border border-gray-200 bg-white shadow-lg p-2 z-50"
              >
                <button
                  onClick={goMyMovies}
                  role="menuitem"
                  className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                >
                  내 영화 목록
                </button>
                <button
                  onClick={goEditInfo}
                  role="menuitem"
                  className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                >
                  정보 수정하기
                </button>
                <button
                  onClick={handleLogout}
                  role="menuitem"
                  disabled={loggingOut}
                  className={`w-full text-left px-4 py-2 rounded-lg text-[#EE4F4F] hover:bg-red-50 ${
                    loggingOut ? "opacity-60 cursor-not-allowed" : ""
                  }`}
                >
                  {loggingOut ? "로그아웃 중..." : "로그아웃"}
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={handleLoginClick}
            className="text-[#EE4F4F] border border-[#EE4F4F] rounded-md px-3 py-1 text-sm md:px-3.5 md:py-1.5 md:text-[15px] lg:px-4 lg:py-2 lg:text-base font-medium hover:bg-[#EE4F4F]/5 active:scale-[0.98] transition"
          >
            로그인
          </button>
        )}
      </div>
    </header>
  );
}
