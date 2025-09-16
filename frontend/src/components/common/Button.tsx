// frontend/src/components/common/Button.tsx

interface ButtonProps {
  onClick?: () => void;
  text: string;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' |'preference'|'empty'|'disabled';
}

export default function Button({ 
  onClick, 
  text, 
  className = '',
  type = 'button',
  disabled = false,
  variant = 'primary'
}: ButtonProps) {
  const baseClasses = "w-full max-w-lg h-14 text-lg mx-auto py-3 rounded-lg font-bold cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed";

  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-custom-lightgray text-custom-darkgray hover:bg-custom-darkgray hover:bg-custom-lightgray';
      case 'danger':
        return 'bg-custom-red text-white hover:bg-custom-red-hover';
      case 'ghost':
        return 'bg-transparent text-gray-800 hover:bg-gray-100';
      case 'empty':
        return 'bg-transparent border border-custom-red text-custom-red hover:bg-red-100 '
      case 'disabled':
        return 'bg-custom-darkgray text-white'
      case 'primary': 
      default: 
        return 'bg-custom-red text-white hover:bg-custom-redhover';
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