// frontend/src/components/common/Button.tsx

interface ButtonProps {
  onClick?: () => void;
  text: string;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' |'preference';
}

export default function Button({ 
  onClick, 
  text, 
  className = '',
  type = 'button',
  disabled = false,
  variant = 'primary'
}: ButtonProps) {
  const baseClasses = "py-3 rounded-lg font-bold cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed";

  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'w-full bg-custom-lightgray text-custom-darkgray hover:bg-custom-darkgray hover:bg-custom-lightgray';
      case 'danger':
        return 'w-full bg-custom-red text-white hover:bg-custom-red-hover';
      case 'ghost':
        return 'w-full bg-transparent text-gray-800 hover:bg-gray-100';
      case 'primary': 
      default: 
        return 'w-full bg-custom-red text-white hover:bg-custom-redhover';
    }
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${baseClasses} ${getVariantClasses()} ${className}`}
      disabled={disabled}
    >
      {text}
    </button>
  );
}