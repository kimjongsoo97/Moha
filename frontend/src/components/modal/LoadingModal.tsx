import { useEffect, useState } from "react";
import loadingMoha from "../../assets/로딩모하.png";
import momo from "../../assets/3d모모.png";
import haha from "../../assets/3d하하.png";

interface LoadingModalProps {
  isOpen: boolean;
  message?: string;
}

export default function LoadingModal({ isOpen, message = "로딩중입니다" }: LoadingModalProps) {
  const [activeCharacter, setActiveCharacter] = useState(0);

  // 모달이 열려있을 때 스크롤 방지
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // 캐릭터 애니메이션 (모모3d -> 하하3d -> 모모3d 순서로 바운스)
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setActiveCharacter(prev => (prev + 1) % 3);
    }, 600); // 0.6초마다 변경

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      {/* 배경 오버레이 */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      
      {/* 모달 컨텐츠 */}
      <div className="relative bg-white rounded-lg p-8 max-w-sm mx-4 text-center shadow-xl">
        {/* 로딩모하 이미지 */}
        {/* <div className="mb-6">
          <img
            src={loadingMoha}
            alt="로딩모하"
            className="w-32 h-32 mx-auto object-contain"
          />
        </div> */}

        {/* 로딩중입니다 텍스트 */}
        <p className="text-gray-700 text-lg font-medium mb-6">{message}</p>

        {/* 바운스 애니메이션 캐릭터들 */}
        <div className="flex justify-center items-end space-x-4 h-16">
          {/* 모모 (첫 번째) */}
          <div 
            className={`transition-transform duration-300 ${
              activeCharacter === 0 ? 'animate-bounce' : ''
            }`}
          >
            <img
              src={momo}
              alt="모모"
              className="w-12 h-12 object-contain"
            />
          </div>

          {/* 하하 (두 번째) */}
          <div 
            className={`transition-transform duration-300 ${
              activeCharacter === 1 ? 'animate-bounce' : ''
            }`}
          >
            <img
              src={haha}
              alt="하하"
              className="w-12 h-12 object-contain"
            />
          </div>

          {/* 모모 (세 번째) */}
          <div 
            className={`transition-transform duration-300 ${
              activeCharacter === 2 ? 'animate-bounce' : ''
            }`}
          >
            <img
              src={momo}
              alt="모모"
              className="w-12 h-12 object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
