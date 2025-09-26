import { Outlet, useLocation, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/layout/BottomNavigation";
import Footer from "../components/layout/Footer";
import TopButton from "@/components/layout/TopButon";

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col min-w-[320px] mx-auto max-w-2xl relative shadow-md bg-white">
      {/* flex-grow를 사용하여 main 영역이 남은 공간을 모두 채우도록 함 */}
      <main className="flex-grow pb-12 flex items-center" id="main">
        {/* pb-20은 BottomNavigation의 높이만큼 콘텐츠 하단에 여백을 줌 */}
        <Outlet />
        <TopButton />
      </main>

      <Footer />
      <BottomNavigation currentPath={location.pathname} onNavigate={(path) => navigate(path)} />
    </div>
  );
}
