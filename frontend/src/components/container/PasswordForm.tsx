// frontend/src/components/container/PasswordForm.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { changePassword } from "@/apis/userApi";
import { useConfirm } from "../common/ConfirmContext";


export default function PasswordForm() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { alert, toast } = useConfirm();

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !newPasswordConfirm) {
      await alert("모든 필드를 입력해주세요.");
      return;
    }

    if (newPassword !== newPasswordConfirm) {
      await alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    if (newPassword.length < 8) {
      await alert("새 비밀번호는 8자 이상이어야 합니다.");
      return;
    }

    if (newPassword.length > 64) {
      await alert("새 비밀번호는 64자 이하이어야 합니다.");
      return;
    }


    // 비밀번호 변경 로직
    setIsLoading(true);
    try {
      const res = await changePassword({
        currentPassword,
        newPassword,
        newPasswordConfirm,
      });
      // await alert('비밀번호가 성공적으로 변경되었습니다.');
      toast(undefined, "비밀번호가 성공적으로 변경되었습니다.", 2500);
      navigate("/mypage/profile");
    } catch (e) {
      const message = e.response.data.message;
      await alert(message);
      // console.log("비밀번호 변경 실패:", e);
    } finally {
      setIsLoading(false);
    }
    // alert('비밀번호가 성공적으로 변경되었습니다.');
    // navigate('/mypage');
  };

  return (
    <div className="mx-auto pt-28 py-6 w-full relative">
      <div className="mx-auto px-4">
        <div className="space-y-8">
          {/* 현재 비밀번호 */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 font-medium">
              현재 비밀번호
            </label>
            <Input
              type="password"
              name="currentPassword"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="현재 비밀번호를 입력해주세요"
            />
          </div>

          {/* 새 비밀번호 */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 font-medium">
              새 비밀번호
            </label>
            <Input
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="새 비밀번호를 입력해주세요"
            />
          </div>

          {/* 비밀번호 확인 */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-600 font-medium">
              비밀번호 확인
            </label>
            <Input
              type="password"
              name="newPasswordConfirm"
              value={newPasswordConfirm}
              onChange={(e) => setNewPasswordConfirm(e.target.value)}
              placeholder="비밀번호를 한 번 더 입력해주세요"
            />
            {/* 안내문 영역 고정 */}
            <div className="min-h-[20px]">
              {newPasswordConfirm && newPassword !== newPasswordConfirm ? (
                <p className="text-xs text-red-500 mt-1">
                  새 비밀번호가 일치하지 않습니다.
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Button
            onClick={handleChangePassword}
            text="변경하기"
            variant={
              newPassword &&
              newPasswordConfirm &&
              newPassword === newPasswordConfirm
                ? "primary"
                : "secondary"
            }
            className="w-full font-bold py-4 px-6 rounded-full"
            disabled={
              !currentPassword ||
              !newPassword ||
              !newPasswordConfirm ||
              newPassword !== newPasswordConfirm
            }
          />
        </div>

        <div className="mt-4 p-4 bg-red-100 rounded-lg">
          <h3 className="text-sm font-medium text-gray-900 mb-2 text-center">
            비밀번호 요구사항
          </h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• 8자 이상 입력</li>
            <li>• 영문, 숫자, 특수문자 조합 권장</li>
            <li>• 이전 비밀번호와 다른 비밀번호 사용</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
