import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Checkbox from "../common/Checkbox";
import { useUserStore } from "@/stores/userStore";
import { deleteUser } from "@/apis/userApi";
import { useConfirm } from "../common/ConfirmContext";

interface DeleteFormProps {
  email: string; // 전달받을 이메일
}

export default function DeleteForm({ email }: DeleteFormProps) {
  const navigate = useNavigate();
  const logout = useUserStore((state) => state.logout);
  const nowUser = useUserStore();
  const [password, setPassword] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [inputEmail, setInputEmail] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { alert, toast } = useConfirm();

  const handleDeleteAccount = async () => {
    if (!confirmDelete) {
      // await alert("탈퇴 확인을 체크해주세요.");
      // return;
      toast(undefined, "탈퇴 확인을 체크해주세요", 2000);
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
      toast(undefined, "계정이 성공적으로 삭제되었습니다.", 2000);
      // await alert("계정이 성공적으로 삭제되었습니다.");
      navigate("/");
    } catch (error: any) {
      // console.error("회원 탈퇴 실패:", error);
      await alert("계정 삭제 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  // 버튼 활성화 조건: 체크박스가 true 이고 입력값이 email과 동일
  const deleteBtnDisabled = !confirmDelete || inputEmail.trim() !== email;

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

      {/* 확인 체크박스 */}
      <div className="mb-8">
        <Checkbox
          id="confirmDelete"
          label="위 주의사항을 모두 확인했으며, 계정 탈퇴에 동의합니다."
          checked={confirmDelete}
          onChange={(e) => setConfirmDelete(e.target.checked)}
        />
      </div>
      {/* 이메일 입력 (체크박스 true일 때만 활성화) */}
      <div className="space-y-2 mb-12">
        <label className="block text-sm text-gray-600 font-medium">
          이메일 확인
        </label>
        <input
          type="text"
          value={inputEmail}
          onChange={(e) => setInputEmail(e.target.value)}
          disabled={!confirmDelete} // ✅ 체크박스가 true여야 입력 가능
          className={`w-full py-3 px-0 text-xl bg-transparent border-0 border-b-2
            ${
              confirmDelete
                ? "border-gray-200 focus:border-gray-400"
                : "border-gray-100 text-gray-400"
            }
            focus:outline-none focus:ring-0 transition-colors`}
          placeholder="가입한 이메일 주소를 입력해주세요."
        />
      </div>
      {/* 탈퇴 버튼 (조건이 만족될 때만 활성화) */}
      <div className="space-y-3">
        <Button
          onClick={handleDeleteAccount}
          text="계정 탈퇴하기"
          disabled={deleteBtnDisabled || loading} // ✅ 조건 미충족 시 비활성화
          variant="danger"
          className="w-full font-bold py-4 px-6 rounded-full"
        />
      </div>
    </div>
  );
}
