
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFoundPage";
import Home from "../pages/main/mainPage";
import Search from "../pages/search/searchPage";
import MovieDetail from "../pages/movie/movieDetailPage";
import MyPage from "../pages/mypage/mypage";
import MyProfile from "../pages/mypage/profilePage";
import EditProfile from "../pages/mypage/editPage";
import Wishlist from "../pages/mypage/wishlistPage";
import ChangePassword from "../pages/mypage/passwordPage";
import DeleteAccount from "../pages/mypage/deletePage";
import MatchingPage from "../pages/matching/matchingPage";
import FriendProfilePage from "../pages/friend/friendPage";
import MatchingResultPage from "../pages/matching/matchingResultPage";
import LoginPage from "../pages/login/loginPage";
import SignUpPage from "../pages/signup/signupPage";
import SignUpSuccessPage from "../pages/signup/successSignupPage";
import FailurePage from "../pages/failure/failurePage";
import PreferenceTestPage from "../pages/preference-test/testPage";
import PreferenceTestResultPage from "../pages/preference-test/testResultPage";
import RecommendPage from "../pages/recommend/recommendPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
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
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignUpPage />,
  },
  {
    path: "/signup/success",
    element: <SignUpSuccessPage />,
  },
  {
    path: "/mypage",
    element: <MyPage />,
  },
  {
    path: "/mypage/profile",
    element: <MyProfile />,
  },
  {
    path: "/mypage/edit",
    element: <EditProfile />,
  },
  {
    path: "/mypage/wishlist",
    element: <Wishlist />,
  },
  {
    path: "/mypage/password",
    element: <ChangePassword />,
  },
  {
    path: "/mypage/delete",
    element: <DeleteAccount />,
  },
  {
    path: "/matching",
    element: <MatchingPage />,
  },
  {
    path: "/friend/profile",
    element: <FriendProfilePage />,
  },
  {
    path: "/matching/result",
    element: <MatchingResultPage />,
  },
  {
    path: "/failure",
    element: <FailurePage />,
  },
  {
    path: "/preference-test",
    element: <PreferenceTestPage />,
  },
    {
    path: "/preference-test/result",
    element: <PreferenceTestResultPage />,
  },
  {
    path: "/recommend",
    element: <RecommendPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
