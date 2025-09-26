import { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { login, redirectToGoogleLogin } from "@/apis/authApi";
import mohaLogo from "../../assets/mohaLogo.png";
import { useUserStore } from "../../stores/userStore";
import { useConfirm } from "../common/ConfirmContext";

export default function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const setLogin = useUserStore((state) => state.setLogin);

  const bootstrapAuth = useUserStore((s) => s.bootstrapAuth);
  const { alert, toast } = useConfirm();

  // ✅ 보호 라우트에서 튕겨왔을 때 한 번만 안내
  useEffect(() => {
    const reason = (location.state as any)?.reason;
    if (reason === "auth-required") {
      toast(undefined, "로그인 후 이용가능한 서비스입니다.", 2000);
      // 뒤로가기로 같은 state 재사용 방지
      navigate(location.pathname, { replace: true, state: {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]); // toast, navigate 굳이 넣지 말기


  // ✅ 로그인 성공 후 되돌아갈 경로 계산
  const returnTo = useMemo(() => {
    const from = (location.state as any)?.from?.pathname;
    return typeof from === "string" ? from : "/";
  }, [location.state]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

   if (!email.trim() || !password.trim()) {
      await alert("이메일과 비밀번호를 입력해주세요."); 
      return;
    }
    setIsLoading(true);

    try {
      const res = await login({
        email,
        password,
      });

      // console.log("로그인 성공:", res.data);
      setLogin({
        nickname: res.data.data.nickname,
        provider: res.data.data.type,
      });

      // 서버 기준 세션 재검증 → store 동기화
      await bootstrapAuth();
      toast(undefined, "로그인이 완료되었습니다!", 2000);
      // await alert("로그인이 완료되었습니다!"); 
      // 메인 페이지로 이동
      // navigate("/"); // 메인 페이지로 이동
      navigate(returnTo, { replace: true });
    } catch (err: any) {
      // console.error("로그인 실패:", err);
      // await alert("이메일 또는 비밀번호가 올바르지 않습니다."); 
      toast(undefined, "이메일 또는 비밀번호가 올바르지 않습니다.", 2500);
    } finally {
      setIsLoading(false);
    }
  };

  // //개발환경
  // const handleLogin = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (isLoading) return;
  //
  //   if (!email.trim() || !password.trim()) {
  //     alert("이메일과 비밀번호를 입력해주세요.");
  //     return;
  //   }
  //
  //   setIsLoading(true);
  //
  //   try {
  //     const res = await login({ email, password });
  //
  //     console.log("✅ 로그인 응답 전체:", res);
  //     console.log("✅ 응답 데이터:", res.data.data);
  //
  //     //  개발환경용
  //
  //     const token = res?.data?.data?.token;
  //     const expiresIn = res?.data?.expiresIn ?? 3600;
  //     if (token) {
  //       console.log("✅ 추출된 토큰:", token);
  //       console.log("✅ 만료 시간(초):", expiresIn);
  //       if (token) {
  //         document.cookie = `AT=${token}; path=/;`;
  //         localStorage.setItem("AT", token); // ✅ axios 인터셉터가 여기서 읽음
  //       }
  //       const expireDate = new Date();
  //       expireDate.setSeconds(expireDate.getSeconds() + expiresIn);
  //       console.log("✅ 계산된 만료 시각:", expireDate.toUTCString());
  //
  //       // 쿠키 세팅
  //       document.cookie = `AT=${token}; path=/; expires=${expireDate.toUTCString()}`;
  //       console.log("✅ 세팅 직후 document.cookie:", document.cookie);
  //     } else {
  //       console.warn("⚠️ 응답에 token 없음!");
  //     }
  //
  //     setLogin({
  //       nickname: res.data.data.userInfo.nickname,
  //       provider: res.data.data.userInfo.type,
  //     });
  //
  //     alert("로그인이 완료되었습니다!");
  //     navigate("/");
  //   } catch (err: any) {
  //     console.error("❌ 로그인 실패:", err);
  //     alert("이메일 또는 비밀번호가 올바르지 않습니다.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleGoogleLogin = () => {
    redirectToGoogleLogin();
  };

  const handleSignUp = () => {
    navigate("/signup");
  };

  return (
    <div className="w-full mx-auto mb-8 px-6 py-12">
      {/* 로고 */}
      <div className="flex justify-center mb-12 py-12">
        <img src={mohaLogo} alt="로그인 페이지" className="w-48" />
      </div>

      {/* 로그인 폼 */}
      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-4 mb-20">
          {/* 이메일 입력 */}
          <Input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일"
            required
            disabled={isLoading}
          />

          {/* 비밀번호 입력 */}
          <Input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            required
            disabled={isLoading}
          />
        </div>

        {/* 소셜 로그인 버튼들 */}
        <div className="space-y-6 ">
          {/* 로그인 버튼 */}
          <Button
            type="submit"
            text={isLoading ? "로그인 중..." : "로그인"}
            variant="primary"
            className="w-full font-bold py-4 px-6 rounded-full"
            disabled={isLoading}
          />

          <Button
            onClick={handleGoogleLogin}
            text="Google 로그인"
            variant="secondary"
            className="w-full font-bold py-4 px-6 rounded-full"
          />

          <Button
            onClick={handleSignUp}
            text="회원가입"
            variant="secondary"
            className="w-full font-bold py-4 px-6 rounded-full"
          />
        </div>

        {/* 추가 링크들 */}
        {/* <div className="text-center space-y-3">
          <button
            onClick={() => alert("비밀번호 찾기 기능을 준비 중입니다.")}
            className="text-gray-600 hover:text-gray-800 text-sm cursor-pointer"
          >
            비밀번호를 잊으셨나요?
          </button>
        </div> */}
      </form>
    </div>
  );
}
