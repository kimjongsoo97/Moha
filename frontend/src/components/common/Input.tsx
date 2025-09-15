// import { useState } from 'react';

// interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
//   // InputHTMLAttributes를 확장하여 type, value, onChange, placeholder, disabled, name 등을 모두 지원
// }

// export default function Input({ type = 'text', className = '', ...props }: InputProps) {
//   const [showPassword, setShowPassword] = useState(false);

//   const isPassword = type === 'password';

//   const handleTogglePassword = () => {
//     setShowPassword(prev => !prev);
//   };

//   const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

//   // 기본 스타일 클래스
//   const baseClasses = "w-full px-4 py-3 border-b-2 border-custom-lightgray focus:outline-none focus:border-custom-darkgray text-sm disabled:bg-custom-lightgray disabled:text-custom-darkgray";

//   return (
//     <div className="relative w-full">
//       <input
//         type={inputType}
//         className={`${baseClasses} ${isPassword ? 'pr-10' : ''} ${className}`}
//         {...props}
//       />
//       {isPassword && (
//         <button
//           type="button"
//           onClick={handleTogglePassword}
//           className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center cursor-pointer text-gray-400 hover:text-gray-600"
//           aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보이기'}
//         >
//           <i className={`ri-eye-${showPassword ? 'line' : 'off-line'}`}></i>
//         </button>
//       )}
//     </div>
//   );
// }
import { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export default function Input({ type = 'text', className = '', value, onChange, ...props }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState(value || '');

  const isPassword = type === 'password';

  const handleTogglePassword = () => {
    setShowPassword(prev => !prev);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onChange?.(e);
  };

  const displayValue = isPassword && !showPassword
    ? [...inputValue].map((_, i) => <i key={i} className="ri-circle-fill"></i>)
    : inputValue;

  return (
    <div className="relative w-full">
      <input
        type={isPassword ? 'text' : type} // 실제 input은 text로 두고 마스킹 처리
        value={inputValue}
        onChange={handleChange}
        className={`${className} w-full px-4 py-3 border-b-2 border-custom-lightgray focus:outline-none focus:border-custom-darkgray text-sm`}
        {...props}
        style={{
          color: isPassword && !showPassword ? 'transparent' : 'inherit',
          caretColor: isPassword && !showPassword ? 'transparent' : 'black', // 커서 숨김
        }}
      />
      {isPassword && !showPassword && (
        <div className="absolute text-custom-darkgray left-4 top-1/2 transform -translate-y-1/2 flex space-x-1 pointer-events-none">
          {displayValue}
        </div>
      )}
      {isPassword && (
        <button
          type="button"
          onClick={handleTogglePassword}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center cursor-pointer text-gray-400 hover:text-gray-600"
          aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보이기'}
        >
          <i className={`ri-eye-${showPassword ? 'line' : 'off-line'}`}></i>
        </button>
      )}
    </div>
  );
}
