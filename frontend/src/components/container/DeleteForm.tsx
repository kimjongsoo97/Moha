import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Checkbox from "../common/Checkbox";
import { useUserStore } from "@/stores/userStore";
import { deleteUser } from "@/apis/userApi";

export default function DeleteForm() {
  const navigate = useNavigate();
  const logout = useUserStore((state) => state.logout);
  const [password, setPassword] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDeleteAccount = async() => {
    if (!confirmDelete) {
      alert("탈퇴 확인을 체크해주세요.");
      return;
    }

    // TODO : 모달창으로 변경
    const finalConfirm = window.confirm(
      "정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다。"
    );
    if (!finalConfirm) return;
    try {
      setLoading(true);

      // ✅ 실제 API 호출 (await 필수)
      await deleteUser();

      // ✅ 스토어 초기화 (isLogin false, user null 등)
      logout();

      alert("계정이 성공적으로 삭제되었습니다.");
      navigate("/");
    } catch (error: any) {
      console.error("회원 탈퇴 실패:", error);
      alert("계정 삭제 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full mt-[80px] space-y-10">
      {/* 경고 메시지 */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div className="flex items-start">
          <div className="w-5 h-5 flex items-center justify-center mt-0.5">
            <i className="ri-error-warning-line text-red-500"></i>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-md text-red-900 mb-1">
              계정 탈퇴 시 주의사항
            </h3>
            <ul className="text-xs text-red-700 space-y-1">
              <li>• 모든 개인 정보가 삭제됩니다</li>
              <li>• 평점 및 리뷰 데이터가 모두 삭제됩니다</li>
              <li>• 찜한 영화 목록이 삭제됩니다</li>
              <li>• 삭제된 데이터는 복구할 수 없습니다</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 비밀번호 입력 */}
      {/* <div className="space-y-2 mb-6">
        <label className="block text-sm text-gray-600 font-medium">비밀번호 확인</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full py-3 px-0 text-xl bg-transparent border-0 border-b-2 border-gray-200 focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors"
            placeholder="비밀번호를 입력해주세요"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <i className={`ri-eye-${showPassword ? 'line' : 'off-line'} text-xl`}></i>
          </button>
        </div>
      </div> */}

      {/* 확인 체크박스 */}
      <div className="mb-8">
        <Checkbox
          id="confirmDelete"
          label="위 주의사항을 모두 확인했으며, 계정 탈퇴에 동의합니다."
          checked={confirmDelete}
          onChange={(e) => setConfirmDelete(e.target.checked)}
        />
      </div>

      {/* 탈퇴 버튼 */}
      <div className="space-y-3">
        <Button
          onClick={handleDeleteAccount}
          text="계정 탈퇴하기"
          disabled={!confirmDelete}
          variant="danger"
          className="w-full font-bold py-4 px-6 rounded-full"
        />
      </div>

      {/* 도움말
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          계정 탈퇴에 문제가 있으시면 고객센터로 문의해주세요.
        </p>
      </div> */}
    </div>
  );
}
