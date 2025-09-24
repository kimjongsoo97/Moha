// frontend/src/router/config.tsx

import type { RouteObject } from "react-router-dom";
import ProtectedRoute from "@/components/common/ProtectedRout";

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
import MatchingInputPage from "../pages/matching/MatchingInputPage";
import GoogleLogin from '../pages/auth/GoogleLogin';
import BackendOAuthRedirect from '../pages/auth/BackendOAuthRedirect';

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

      // --- 마이페이지(MyPage) ---
      {
        path: "mypage",
        children: [
          { path: "profile", element: <ProtectedRoute><MyProfile /></ProtectedRoute> },
          { path: "edit", element: <ProtectedRoute><MypageEdit /></ProtectedRoute> },
          { path: "wishlist", element: <ProtectedRoute><WishList /></ProtectedRoute> },
          { path: "editPassword", element: <ProtectedRoute><EditPassword /></ProtectedRoute> },
          { path: "delete", element: <ProtectedRoute><MypageDelete /></ProtectedRoute> },
        ],
      },

      // --- 매칭(Matching) ---
      {
        path: "matching",
        children: [
          { index: true, element: <ProtectedRoute><Matching /></ProtectedRoute> },
          { path: "input/:userEmail", element: <ProtectedRoute><MatchingInputPage /></ProtectedRoute> },
          { path: "profile", element: <ProtectedRoute><MatchingProfile /></ProtectedRoute> },
          { path: "result", element: <ProtectedRoute><MatchingResult /></ProtectedRoute> }, 
        ],
      },

      // --- 취향 테스트(Preference Test) ---
      {
        path: "test",
        children: [
          { path: "preview", element: <PreferenceTestPreview /> },
          { path: "question", element: <PreferenceTest /> },
          { path: "result", element: <TestResult /> },
        ],
      },

      // --- 추천(Recommend) ---
      {
        path: "recommend",
        children: [
          { index: true, element: <ProtectedRoute><Recommend /></ProtectedRoute>},
          { path: "result", element: <ProtectedRoute><RecommendResult /></ProtectedRoute> },
        ],
      },

      //공통
      { path: "/failure", element: <FailurePage /> },
      { path: "googlelogin", element: <GoogleLogin /> },
      { path: "*", element: <NotFound /> },
    ]
  },
  
  // 2. OAuth 콜백 처리 (백엔드 리다이렉트 경로)
  {
    path: "/v1/oauth/callback",
    element: <BackendOAuthRedirect />
  },
  
  // 3. 레이아웃 (Footer 적용 안 할 페이지)는 이 아래에
  
];

export default routes;
