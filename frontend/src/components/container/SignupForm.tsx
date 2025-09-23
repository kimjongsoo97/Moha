import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { signup, checkNickname, checkEmail } from "@/apis/authApi";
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
  const [isDuple, setIsDuple] = useState<boolean | null>(null); // 닉네임 중복
  const [isValidEmail, setIsValidEmail] = useState<boolean | null>(null); // 이메일 유효성
  const [isEmailDuple, setIsEmailDuple] = useState<boolean | null>(null);
  const setLogin = useUserStore((state) => state.setLogin);

  // 입력값 변경
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setIsValidEmail(emailRegex.test(value));
    }
  };

  // 회원가입 처리
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const res = await signup({
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        nickname: formData.nickname,
        type: "USER",
      });

      // console.log("회원가입 성공:", res.data);
      if (res.data?.success) {
        setLogin({
          nickname: formData.nickname,
          provider: "LOCAL",
        });
      }
      // alert("회원가입이 완료되었습니다!");
      navigate("/signup/success");
    } catch (err: any) {
      // console.error("회원가입 실패:", err);
      // alert("회원가입 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };
  // 이메일 중복 확인
  const emailCheck = async () => {
    const email = formData.email.trim();
    // console.log(email);
    if (!email) {
      alert("이메일을 입력해주세요.");
      return;
    }

    try {
      const res = await checkEmail(email);
      // console.log("이메일 중복 확인 결과:", res.data);

      if (res.data?.success) {
        // available = true → 사용 가능, false → 이미 사용 중
        setIsEmailDuple(!res.data.data.available);
      }
    } catch (err: any) {
      if (err.response) {
        // console.error("응답 오류:", err.response.status, err.response.data);
      } else {
        // console.error("요청 자체 실패:", err.message);
      }
    }
  };
  // 닉네임 중복 확인
  const nickNameCheck = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const nickname = e.target.value.trim();
    setFormData((prev) => ({
      ...prev,
      nickname,
    }));

    if (!nickname) {
      setIsDuple(null);
      return;
    }

    try {
      const res = await checkNickname(nickname);
      // console.log("닉네임 중복 확인 결과:", res.data);

      if (res.data?.success) {
        const available = res.data?.data?.available;
        setIsDuple(!available);
      }
    } catch (err) {
      // console.error("닉네임 중복 확인 실패:", err);
    }
  };

  const combineChangeCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleInputChange(e);
    nickNameCheck(e);
  };

  // 비밀번호 불일치 여부
  const isPasswordMismatch =
    formData.password &&
    formData.confirmPassword &&
    formData.password !== formData.confirmPassword;

  // 비밀번호 길이 유효성
  const isPasswordLengthInvalid =
    formData.password.length > 0 &&
    (formData.password.length < 8 || formData.password.length > 16);

  // 가입 버튼 비활성화 조건
  const isFormInvalid =
    !formData.email.trim() ||
    !formData.nickname.trim() ||
    !formData.password.trim() ||
    !formData.confirmPassword.trim() ||
    isEmailDuple !== false ||
    isDuple !== false || // 닉네임이 반드시 사용 가능해야 함
    isPasswordMismatch ||
    isPasswordLengthInvalid;

  return (
    <div className="w-full mx-auto px-6 py-16">
      {/* 로고 */}
      <div className="flex justify-center mb-12">
        <img src={mohaLogo} alt="모하 로고" className="w-48" />
      </div>

      {/* 회원가입 폼 */}
      <form onSubmit={handleSignUp} className="space-y-6 mb-12">
        {/* 이메일 */}
        <div className="relative">
          <div >
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="이메일"
              required
              disabled={isLoading}
              className="pr-28" // 버튼 자리 확보
            />
            <button
              onClick={emailCheck}
              className="absolute right-2 top-1  h-8 text-xs px-2 py-1 bg-custom-red text-white rounded-md"
            >
              중복 확인
            </button>
          </div>
          {isValidEmail === false && (
            <p className="mt-1 text-sm text-red-500">
              올바른 이메일 형식이 아닙니다.
            </p>
          )}
          {isEmailDuple !== null && (
            <p
              className={`mt-1 text-sm ${
                isEmailDuple ? "text-red-500" : "text-green-500"
              }`}
            >
              {isEmailDuple
                ? "이미 사용중인 이메일입니다."
                : "사용 가능한 이메일입니다."}
            </p>
          )}
        </div>

        {/* 닉네임 */}
        <div className="relative">
          <Input
            type="text"
            name="nickname"
            value={formData.nickname}
            onChange={combineChangeCheck}
            placeholder="닉네임"
            required
            disabled={isLoading}
            className="pr-40"
          />
          {isDuple !== null && (
            <span
              className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm whitespace-nowrap ${
                isDuple ? "text-red-500" : "text-green-500"
              }`}
            >
              {isDuple ? "이미 사용중" : "사용 가능"}
            </span>
          )}
        </div>

        {/* 비밀번호 */}
        <div>
          <Input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="비밀번호 (8~16자)"
            required
            minLength={8}
            maxLength={16}
            disabled={isLoading}
          />
          {isPasswordLengthInvalid && (
            <p className="mt-1 text-sm text-red-500">
              비밀번호는 8~16자여야 합니다.
            </p>
          )}
        </div>

        {/* 비밀번호 확인 */}
        <div>
          <Input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            placeholder="비밀번호 확인"
            required
            minLength={8}
            maxLength={16}
            disabled={isLoading}
          />
          {isPasswordMismatch && (
            <p className="mt-1 text-sm text-red-500">
              비밀번호가 일치하지 않습니다.
            </p>
          )}
        </div>

        <div className="pt-8">
          <Button
            type="submit"
            text={isLoading ? "가입 중..." : "가입하기"}
            disabled={isLoading || isFormInvalid}
            variant={isFormInvalid ? "secondary" : "primary"}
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
