// frontend/src/router/config.tsx

import type { RouteObject } from "react-router-dom";

// Layout
import MainLayout from "../pages/MainLayout";

// Pages
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import SignupSuccess from "../pages/auth/SignupSuccess";
import FailurePage from "../pages/failure/FailurePage";
import MainPage from "../pages/main/MainPage";
import Matching from "../pages/matching/Matching";
import MatchingProfile from "../pages/matching/MatchingProfile";
import MatchingResult from "../pages/matching/MatchingResult";
import MovieDetail from "../pages/movie/MovieDetail";
import MyProfile from "../pages/mypage/MyProfile";
import MypageDelete from "../pages/mypage/MypageDelete";
import MypageEdit from "../pages/mypage/MypageEdit";
import EditPassword from "../pages/mypage/EditPassword";
import WishList from "../pages/mypage/WishList";
import Recommend from "../pages/recommend/Recommend";
import RecommendResult from "../pages/recommend/RecommendResult";
import Search from "../pages/search/Search";
import PreferenceTestPreview from "../pages/test/PreferenceTestPreview";
import PreferenceTest from "../pages/test/PreferenceTest";
import TestResult from "../pages/test/TestResult";
import NotFound from "../pages/NotFoundPage";

const routes: RouteObject[] = [
  // 1. Main Layout (Footer and BottomNavigation are included)
  {
    path: "/",
    element: <MainLayout />,
    children: [
      // Main
      { index: true, element: <MainPage /> },
      { path: "search", element: <Search /> },

      // Auth
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "signup/success", element: <SignupSuccess /> },
      
      // Movie
      { path: "movie/:id", element: <MovieDetail /> },

      // My Page
      { path: "mypage/profile", element: <MyProfile /> },
      { path: "mypage/edit", element: <MypageEdit /> },
      { path: "mypage/wishlist", element: <WishList /> },
      { path: "mypage/editPassword", element: <EditPassword /> },
      { path: "mypage/delete", element: <MypageDelete /> },

      // Matching
      { path: "matching", element: <Matching /> },
      { path: "matching/profile", element: <MatchingProfile /> },
      { path: "matching/result", element: <MatchingResult /> },

      // Preference Test
      { path: "test/preview", element: <PreferenceTestPreview /> },
      { path: "test/question", element: <PreferenceTest /> },
      { path: "test/result", element: <TestResult /> },

      // Recommend
      { path: "recommend", element: <Recommend /> },
      { path: "recommend/result", element: <RecommendResult /> },

      //
      { path: "/failure", element: <FailurePage /> },
      { path: "*", element: <NotFound /> },
    ]
  },
  
  // 2. 레이아웃 (Footer 적용 안 할 페이지)는 이 아래에
  
];

export default routes;
