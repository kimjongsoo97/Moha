// components/common/ConfirmContext.tsx

import React, { createContext, useContext, useState } from "react";

// 커스텀 Confirm의 타입 정의
type DialogState = {
  message: string;
  onClickOK: () => void;
  onClickCancel?: () => void;
  okLabel?: string;
  cancelLabel?: string;
};

type Type = {
  confirm: (
    message: string,
    okLabel?: string,
    cancelLabel?: string,
    onClickOK?: () => void, // ok 버튼 클릭 시 동작 지정
    onClickCancel?: () => void
  ) => Promise<boolean>;
  alert: (
    message: string,
    okLabel?: string,
    onClickOK?: () => void
  ) => Promise<void>;
};

const ConfirmContext = createContext<Type>({
  confirm: () => new Promise((_, reject) => reject()), // 기본 reject 반환
  alert: () => new Promise((_, reject) => reject()),
});

export const useConfirm = () => {
  return useContext(ConfirmContext);
};

export const ConfirmProvider: React.FC = ({ children }) => {
  const [state, setState] = useState<DialogState | undefined>(undefined);

  // confirm 처리
  const confirm = (
    message: string,
    okLabel?: string,
    cancelLabel?: string,
        onClickOK?: () => void,  
    onClickCancel?: () => void 

  ): Promise<boolean> => {
    return new Promise((resolve) => {
      setState({
        message: message,
        okLabel,
        cancelLabel,
         onClickOK: () => {
          setState(undefined);
          if (onClickOK) onClickOK();  // onClickOK 함수 실행
          resolve(true);
        },
        onClickCancel: () => {
          setState(undefined);
          if (onClickCancel) onClickCancel(); // onClickCancel 함수 실행
          resolve(false);
        },
      });
    });
  };

  // alert 처리
  const alert = (
    message: string,
    okLabel?: string,
    onClickOK?: () => void // alert에서 ok 버튼 클릭 시 동작
  ): Promise<void> => {
    return new Promise((resolve) => {
      setState({
        message: message,
        okLabel,
        onClickOK: () => {
          setState(undefined);
          if (onClickOK) onClickOK(); // onClickOK 함수 실행
          resolve();
        },
      });
    });
  };

  // confirm 창 외부 클릭 시 창 닫기
  const closeConfirm = () => {
    setState(undefined); // state 초기화로 창 닫기
  };

  return (
    <ConfirmContext.Provider value={{ confirm, alert }}>
      {children}

      {/* Confirm 다이얼로그 렌더링 */}
      {state && (
        <div
          className="fixed inset-0 flex justify-center items-center bg-gray-500 bg-opacity-50 z-50"
          onClick={closeConfirm} // 배경 클릭 시 창 닫기
        >
          <div
            className="bg-white px-8 py-12 rounded-lg shadow-lg w-96 relative"
            onClick={(e) => e.stopPropagation()} // 다이얼로그 영역 클릭 시 배경 클릭이 아니라 창만 클릭하도록
          >
            {/* 닫기 버튼 (X 아이콘) */}
            <button
              className="absolute top-2 right-3 text-xl text-gray-500"
              onClick={closeConfirm}
            >
              <i className="ri-close-fill text-custom-black" />
            </button>

            <p className="text-center text-lg mb-4">{state.message}</p>
            <div className="flex justify-around">
              <button
                onClick={state.onClickOK}
                className="px-4 py-2 bg-custom-red text-white rounded hover:bg-red-600"
              >
                {state.okLabel || "확인"}
              </button>
              {state.onClickCancel && (
                <button
                  onClick={state.onClickCancel}
                  className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                >
                  {state.cancelLabel || "취소"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
};
