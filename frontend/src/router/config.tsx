// frontend/src/router/config.tsx

import type { RouteObject } from "react-router-dom";

// pages/auth
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import SignupSuccess from "../pages/auth/SignupSuccess";

// pages/failure
import FailurePage from "../pages/failure/FailurePage";

// pages/main
import MainPage from "../pages/main/MainPage";

// pages/matching
import Matching from "../pages/matching/Matching";
import MatchingProfile from "../pages/matching/MatchingProfile";
import MatchingResult from "../pages/matching/MatchingResult";

// pages/movie
import MovieDetail from "../pages/movie/MovieDetail";

// pages/mypage
import MyProfile from "../pages/mypage/MyProfile";
import MypageDelete from "../pages/mypage/MypageDelete";
import MypageEdit from "../pages/mypage/MypageEdit";
import EditPassword from "../pages/mypage/EditPassword";
import WishList from "../pages/mypage/WishList";

// pages/recommend
import Recommend from "../pages/recommend/Recommend";
import RecommendResult from "../pages/recommend/RecommendResult";

// pages/search
import Search from "../pages/search/Search";

// pages/test
import PreferenceTestPreview from "../pages/test/PreferenceTestPreview";
import PreferenceTest from "../pages/test/PreferenceTest";
import TestResult from "../pages/test/TestResult";

// pages/NotFound
import NotFound from "../pages/NotFoundPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/search",
    element: <Search />,
  },
  {
    path: "/movie/:id",
    element: <MovieDetail />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/signup/success",
    element: <SignupSuccess />,
  },
  {
    path: "/mypage/profile",
    element: <MyProfile />,
  },
  {
    path: "/mypage/edit",
    element: <MypageEdit />,
  },
  {
    path: "/mypage/wishlist",
    element: <WishList />,
  },
  {
    path: "/mypage/editPassword",
    element: <EditPassword />,
  },
    {
    path: "/mypage/delete",
    element: <MypageDelete />,
  },,
  {
    path: "/matching",
    element: <Matching />,
  },
  {
    path: "/matching/profile",
    element: <MatchingProfile />,
  },
  {
    path: "/matching/result",
    element: <MatchingResult />,
  },
  {
    path: "/failure",
    element: <FailurePage />,
  },
  {
    path: "/test/preview",
    element: <PreferenceTestPreview />,
  },
  {
    path: "/test/question",
    element: <PreferenceTest />,
  },
  {
    path: "/test/result",
    element: <TestResult />,
  },
  {
    path: "/recommend",
    element: <Recommend />,
  },
  {
    path: "/recommend/result",
    element: <RecommendResult />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
