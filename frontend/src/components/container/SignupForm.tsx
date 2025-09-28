import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { signup, checkNickname, checkEmail } from "@/apis/authApi";
import mohaLogo from "../../assets/mohaLogo.png";
import { useUserStore } from "@/stores/userStore";
import Checkbox from "@/components/common/Checkbox";
import { useConfirm } from "../common/ConfirmContext";

export default function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    nickname: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isRandomName, setIsRandomName] = useState(false);
  const [isDuple, setIsDuple] = useState<boolean | null>(null); // 닉네임 중복
  const [isValidEmail, setIsValidEmail] = useState<boolean | null>(null); // 이메일 유효성
  const [isEmailDuple, setIsEmailDuple] = useState<boolean | null>(null);
  const setLogin = useUserStore((state) => state.setLogin);
  const { alert } = useConfirm();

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
      setIsEmailDuple(null);
    }
  };

  // 회원가입 처리
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    // 폼이 유효하지 않으면 submit 막기
    if (isFormInvalid || isLoading) {
      return;
    }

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
      await alert("회원가입 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };
  // 이메일 중복 확인
  const emailCheck = async () => {
    const email = formData.email.trim();
    // console.log(email);
    if (!email) {
      await alert("이메일을 입력해주세요.");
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

  // 닉네임 관련 상태 추가
  const [isNicknameValid, setIsNicknameValid] = useState<boolean | null>(null);

  // 닉네임 입력 + 유효성 + 중복 체크
  const handleNicknameChange = async (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.CompositionEvent<HTMLInputElement>
  ) => {
    const value =
      "nativeEvent" in e && "data" in e.nativeEvent
        ? (e.target as HTMLInputElement).value
        : (e.target as HTMLInputElement).value;
    const nickname = value.trim();
    setFormData((prev) => ({ ...prev, nickname }));

    if (!nickname) {
      setIsNicknameValid(null);
      setIsDuple(null);
      return;
    }

    // 1️⃣ 글자수/문자 종류 유효성 체크
    const nicknameRegex = /^[가-힣a-zA-Z0-9]{2,12}$/;
    const valid = nicknameRegex.test(nickname);
    setIsNicknameValid(valid);

    // 2️⃣ 유효하지 않으면 중복체크 하지 않음
    if (!valid) {
      setIsDuple(null);
      return;
    }

    // 3️⃣ 유효하면 중복 체크 API 호출
    try {
      const res = await checkNickname(nickname);
      if (res.data?.success) {
        const available = res.data.data.available;
        setIsDuple(!available);
      }
    } catch (err) {
      setIsDuple(null);
    }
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
    !formData.password.trim() ||
    !formData.confirmPassword.trim() ||
    isEmailDuple !== false ||
    isDuple !== false || // 닉네임이 반드시 사용 가능해야 함
    isPasswordMismatch ||
    isPasswordLengthInvalid ||
    (!isRandomName && (!formData.nickname.trim() || isDuple !== false));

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
          <div>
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
              disabled={!isValidEmail || isLoading} // ✅ 이메일 형식이 유효할 때만 클릭 가능
              className={`absolute right-2 top-1 h-8 text-xs px-2 py-1 rounded-md text-white
        ${
          !isValidEmail || isLoading
            ? "bg-custom-lightgray text-gray-500 cursor-not-allowed"
            : "bg-custom-red text-white hover:bg-red-600"
        }`}
            >
              중복 확인
            </button>
          </div>

          {/* 안내 메시지 공간 고정, h-5로 고정 */}
          <p
            className={`mt-1 text-sm h-5 px-4
    ${
      isValidEmail === false
        ? "text-red-500"
        : isEmailDuple === null
        ? "text-gray-500"
        : isEmailDuple
        ? "text-red-500"
        : "text-green-500"
    }
  `}
          >
            {!formData.email
              ? ""
              : isValidEmail === false
              ? "올바른 이메일 형식이 아닙니다."
              : isEmailDuple === null
              ? "" // 중복 확인 전
              : isEmailDuple
              ? "이미 사용중인 이메일입니다."
              : "사용 가능한 이메일입니다."}
          </p>
        </div>

        {/* 닉네임 */}
        <div className="relative">
          <Input
            type="text"
            name="nickname"
            value={formData.nickname}
            onChange={handleNicknameChange}
            onCompositionEnd={handleNicknameChange}
            placeholder="닉네임(2~12자, 한글/영문/숫자만)"
            required
            disabled={isLoading || isRandomName}
          />
          <div className="mt-2">
            <Checkbox
              id="RandomNickname"
              label="랜덤 닉네임 생성"
              checked={isRandomName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const checked = e.target.checked;
                setIsRandomName(checked);

                if (checked) {
                  // 체크 시 닉네임 초기화 + 비활성화 + 중복 false
                  setFormData((prev) => ({ ...prev, nickname: "" }));
                  setIsDuple(false);
                  setIsNicknameValid(null);
                } else {
                  // 체크 해제 시 초기화만 (필요시)
                  setIsDuple(null);
                  setIsNicknameValid(null);
                }
              }}
            />
          </div>
          <p
            className={`mt-1 text-sm h-5 px-4 ${
              !formData.nickname
                ? "text-gray-500" // 입력 없을 때 회색
                : isNicknameValid === false
                ? "text-red-500" // 글자수/문자 불일치 빨강
                : isDuple === null
                ? "text-gray-500" // 조건 만족했지만 중복 체크 전 회색
                : isDuple
                ? "text-red-500" // 중복일 때 빨강
                : "text-green-500" // 사용 가능 초록
            }`}
          >
            {!formData.nickname
              ? ""
              : isNicknameValid === false
              ? "닉네임은 2~12자, 한글/영문/숫자만 가능합니다."
              : isDuple === null
              ? "" // 조건 만족했지만 중복 체크 완료 전
              : isDuple
              ? "중복된 닉네임입니다."
              : "사용 가능한 닉네임입니다."}
          </p>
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
          {/* 입력값 검증 */}
          <p className="mt-1 text-sm h-5 px-4 text-red-500">
            {formData.password && isPasswordLengthInvalid
              ? "비밀번호는 8~16자여야 합니다."
              : " "}
          </p>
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

          {/* 입력값 검증 */}
          <p className="mt-1 text-sm h-5 px-4 text-red-500">
            {formData.confirmPassword && isPasswordMismatch
              ? "비밀번호가 일치하지 않습니다."
              : " "}
          </p>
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
