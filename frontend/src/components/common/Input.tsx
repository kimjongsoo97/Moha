import { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  // InputHTMLAttributes를 확장하여 type, value, onChange, placeholder, disabled, name 등을 모두 지원
}

export default function Input({ type = 'text', className = '', autoComplete, onChange, ...props }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';

  const handleTogglePassword = () => {
    setShowPassword(prev => !prev);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = e.target.value.replace(/[^a-zA-Z0-9ㄱ-ㅎㅏ-ㅣ가-힣!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~\s]/g, '');
    e.target.value = sanitizedValue;
    if (onChange) {
      onChange(e);
    }
  };

  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="relative w-full">
      <input
        type={inputType}
        disabled={props.disabled} 
        className={`${className} w-full px-4 py-3 border-b-2 border-custom-lightgray focus:outline-none focus:border-custom-darkgray text-sm disabled:text-custom-darkgray disabled:bg-gray-200`}
         autoComplete={isPassword ? 'new-password' : autoComplete || undefined}
        {...props}
        onChange={handleInputChange}
      />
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
