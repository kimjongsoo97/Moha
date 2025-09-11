import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import Input from '../common/Input';

interface DeleteFormProps {
  onCancel: () => void;
}

export default function DeleteForm({ onCancel }: DeleteFormProps) {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDeleteAccount = () => {
    if (!password) {
      alert('비밀번호를 입력해주세요.');
      return;
    }

    if (!confirmDelete) {
      alert('탈퇴 확인을 체크해주세요.');
      return;
    }

    // 계정 삭제 확인
    const finalConfirm = window.confirm(
      '정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.'
    );

    if (finalConfirm) {
      // 계정 삭제 로직
      alert('계정이 성공적으로 삭제되었습니다.');
      navigate('/');
    }
  };

  const deleteButtonClassName =
    password && confirmDelete
      ? 'bg-red-600 text-white hover:bg-red-700 font-medium'
      : 'bg-gray-300 text-gray-500 font-medium cursor-not-allowed';

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 relative">
      {/* 페이지 제목 */}
      <h1 className="text-xl font-bold text-center mb-8">계정 탈퇴</h1>

      <div className="max-w-md mx-auto">
        {/* 경고 메시지 */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <div className="w-5 h-5 flex items-center justify-center mt-0.5">
              <i className="ri-error-warning-line text-red-500"></i>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-900 mb-1">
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
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
            비밀번호 확인
          </label>
          <Input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="계정 탈퇴를 위해 비밀번호를 입력하세요"
            className="text-sm"
          />
        </div>

        {/* 확인 체크박스 */}
        <div className="mb-8">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmDelete}
              onChange={(e) => setConfirmDelete(e.target.checked)}
              className="mt-1"
            />
            <span className="text-sm text-gray-700 leading-relaxed">
              위 주의사항을 모두 확인했으며, 계정 탈퇴에 동의합니다. 삭제된
              데이터는 복구할 수 없음을 이해합니다.
            </span>
          </label>
        </div>

        {/* 탈퇴 버튼 */}
        <div className="space-y-3">
          <Button
            onClick={handleDeleteAccount}
            text="계정 탈퇴하기"
            className={deleteButtonClassName}
            disabled={!password || !confirmDelete}
          />

          <Button
            onClick={onCancel}
            text="취소"
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium"
          />
        </div>

        {/* 도움말 */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            계정 탈퇴에 문제가 있으시면 고객센터로 문의해주세요.
          </p>
        </div>
      </div>
    </div>
  );
}
