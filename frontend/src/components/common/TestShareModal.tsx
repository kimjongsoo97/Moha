// frontend/src/components/common/TestShareModal.tsx

interface TestShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TestShareModal({ isOpen, onClose }: TestShareModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-information-line text-gray-600 text-2xl"></i>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">알림</h3>
          <p className="text-gray-600 mb-6">아직 구현 전입니다</p>
          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
