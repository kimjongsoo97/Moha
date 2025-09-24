import { useAuthStore } from "../../stores/auth";
import { useConfirm } from "../common/ConfirmContext";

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
  const { user } = useAuthStore();
  const { alert, confirm } = useConfirm();

  const navigationItems: NavigationItem[] = [
    {
      id: "search",
      label: "검색 / 평가",
      icon: "ri-search-line",
      path: "/search",
    },
    {
      id: "matching",
      label: "궁합보기",
      icon: "ri-heart-2-line",
      path: "/matching",
    },
    { id: "home", label: "홈", icon: "ri-home-line", path: "/" },
    {
      id: "recommend",
      label: "추천받기",
      icon: "ri-star-line",
      path: "/recommend",
    },
    {
      id: "mypage",
      label: "마이페이지",
      icon: "ri-user-line",
      path: "/mypage/profile",
    },
  ];

  const handleNavigate = async (path: string) => {
    window.scrollTo(0, 0);

    if (
      (path === "/recommend" ||
        path === "/matching" ||
        path === "/mypage/profile") &&
      !user
    ) {
      await alert("로그인이 필요한 기능입니다.", "로그인하러 가기", () => {
        onNavigate("/login");
      });
    } else {
      onNavigate(path);
    }
  };

  const isCurrentPath = (itemPath: string) => {
    if (itemPath === "/") {
      return currentPath === itemPath;
    }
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
            className={`flex flex-col items-center justify-center px-2 py-1 cursor-pointer ${
              isCurrentPath(item.path)
                ? "text-custom-red"
                : "text-custom-darkgray"
            }`}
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
