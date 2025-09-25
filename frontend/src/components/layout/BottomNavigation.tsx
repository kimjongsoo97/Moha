// src/components/.../BottomNavigation.tsx
import { useConfirm } from "../common/ConfirmContext";
import { useUserStore } from "@/stores/userStore";

interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}

interface BottomNavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function BottomNavigation({
  currentPath,
  onNavigate,
}: BottomNavigationProps) {
  const { alert } = useConfirm();

  // ✅ 통합 스토어만 사용
  const { isLogin, isReady } = useUserStore();

  const navigationItems: NavigationItem[] = [
    { id: "search", label: "검색 / 평가", icon: "ri-search-line", path: "/search" },
    { id: "matching", label: "궁합보기", icon: "ri-heart-2-line", path: "/matching" },
    { id: "home", label: "홈", icon: "ri-home-line", path: "/" },
    { id: "recommend", label: "추천받기", icon: "ri-star-line", path: "/recommend" },
    { id: "mypage", label: "마이페이지", icon: "ri-user-line", path: "/mypage/profile" },
  ];

  const isProtected = (path: string) =>
    path === "/recommend" || path === "/matching" || path === "/mypage/profile";

  const handleNavigate = async (path: string) => {
    window.scrollTo(0, 0);

    // ⛔ 재검증 전에는 동작 막기(초기 깜빡임/오판정 방지)
    if (!isReady) return;

    if (isProtected(path) && !isLogin) {
      await alert("로그인이 필요한 기능입니다.", "로그인하러 가기", () => {
        onNavigate("/login");
      });
      return;
    }

    onNavigate(path);
  };

  const isCurrentPath = (itemPath: string) => {
    if (itemPath === "/") return currentPath === itemPath;
    return currentPath.startsWith(itemPath);
  };

  return (
    // <div className="fixed bottom-0 left-0 right-0 bg-navbar shadow-[0_-2px_8px_rgba(0,0,0,0.1)] z-50">
    <div className="fixed bottom-0 left-0 right-0 w-[100%] z-50">
      <div className="mx-auto min-w-[320px] flex justify-around items-center py-2 max-w-2xl bg-grayscale-10 border-solid border-t border-grayscale-30">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigate(item.path)}
            disabled={!isReady} // ✅ 준비 전엔 클릭 불가
            className={`flex flex-col items-center justify-center px-2 py-1 cursor-pointer ${
              !isReady ? "opacity-50 pointer-events-none" : ""
            } ${isCurrentPath(item.path) ? "text-custom-red" : "text-custom-darkgray"}`}
          >
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className={`${item.icon} text-lg`}></i>
            </div>
            <span className="text-xs whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
