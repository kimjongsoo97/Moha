import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { signup, checkNickname } from "@/apis/authApi";
import mohaLogo from "../../assets/mohaLogo.png";
import { useUserStore } from "@/stores/userStore";

export default function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    nickname: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isDuple, setIsDuple] = useState(false);

  const setLogin = useUserStore((state) => state.setLogin);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.email.trim() ||
      !formData.password.trim() ||
      !formData.nickname.trim()
    ) {
      alert("모든 필드를 입력해주세요.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    if (formData.password.length < 8 || formData.password.length > 64) {
      alert("비밀번호는 8자 이상 64자 이하이어야 합니다.");
      return;
    }

    setIsLoading(true);
    try {
      // JSON 요청 전송
      const res = await signup({
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        nickname: formData.nickname,
        type: "USER", // 필요 시 선택값/하드코딩
      });

      console.log("회원가입 성공:", res.data);
      // #### 핵심: 회원가입 성공 시 전역 상태 업데이트
      if (res.data?.success) {
        setLogin({
          nickname: formData.nickname,
          provider: "LOCAL", // 이메일 가입이므로 LOCAL
        });
      }
      alert("회원가입이 완료되었습니다!");
      navigate("/signup/success");
    } catch (err: any) {
      console.error("회원가입 실패:", err);
      alert("회원가입 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const nickNameCheck = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const nickname = e.target.value.trim();
    setFormData((prev) => ({
      ...prev,
      nickname, // 입력 값은 기존 상태에도 반영
    }));

    if (!nickname) return; // 값이 없으면 API 호출 X

    try {
      const res = await checkNickname(nickname);
      console.log("닉네임 중복 확인 결과:", res.data);

      // ✅ API 응답 구조에 맞춰 로직 작성
      // 예: { success: true, data: { available: true } }
      if (res.data?.success) {
        const available = res.data?.data?.available;
        if (!available) {
          setIsDuple(true);
        } else {
          console.log("사용 가능한 닉네임입니다.");
          setIsDuple(false);
        }
      }
    } catch (err) {
      console.error("닉네임 중복 확인 실패:", err);
    }
  };

  const combineChangeCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleInputChange(e);
    nickNameCheck(e);
  };

  const isPasswordMismatch = !!(
    formData.email &&
    formData.password &&
    formData.confirmPassword &&
    (formData.password !== formData.confirmPassword || isDuple)
  );

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      {/* 로고 */}
      <div className="flex justify-center mb-12">
        <img src={mohaLogo} alt="모하 로고" className="w-48" />
      </div>
      <div>{isDuple ? "중복" : "사용가능"}</div>

      {/* 회원가입 폼 */}
      <form onSubmit={handleSignUp} className="space-y-6 mb-12">
        <Input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="이메일"
          required
          disabled={isLoading}
        />

        <div className="relative">
          <Input
            type="text"
            name="nickname"
            value={formData.nickname}
            onChange={combineChangeCheck}
            placeholder="닉네임"
            required
            disabled={isLoading}
            className="pr-40" // 오른쪽 공간 확보
          />
          {isDuple && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-red-500 whitespace-nowrap">
              이미 사용중인 닉네임입니다
            </span>
          )}
        </div>

        <Input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="비밀번호"
          required
          minLength={6}
          disabled={isLoading}
        />

        <Input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="비밀번호 확인"
          required
          disabled={isLoading}
        />

        <div className="pt-8">
          <Button
            type="submit"
            text={isLoading ? "가입 중..." : "가입하기"}
            disabled={isLoading || isPasswordMismatch}
            variant={isPasswordMismatch ? "secondary" : "primary"}
            className="w-full py-4"
          />
        </div>
      </form>

      {/* 이미 계정이 있는 경우 */}
      <div className="text-center">
        <p className="text-gray-700 text-lg">이미 계정이 있으신가요?</p>
        <Button
          onClick={() => navigate("/login")}
          text="로그인하기"
          variant="ghost"
          className="w-auto text-blue-600 hover:text-blue-800 ml-2 font-medium underline"
        />
      </div>
    </div>
  );
}
