import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { signup } from "@/apis/authApi";

export default function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    nickname: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim() || !formData.nickname.trim()) {
      alert("모든 필드를 입력해주세요.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    if (formData.password.length < 6) {
      alert("비밀번호는 6자 이상이어야 합니다.");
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
      alert("회원가입이 완료되었습니다!");
      navigate("/signup/success");
    } catch (err: any) {
      console.error("회원가입 실패:", err);
      alert("회원가입 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      {/* 로고 */}
      <div className="text-center mb-20">
        <h1 className="text-6xl font-bold text-black" style={{ fontFamily: "Pacifico, serif" }}>
          LOGO
        </h1>
      </div>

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

        <Input
          type="text"
          name="nickname"
          value={formData.nickname}
          onChange={handleInputChange}
          placeholder="닉네임"
          required
          disabled={isLoading}
        />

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
            disabled={isLoading}
            variant="primary"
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
