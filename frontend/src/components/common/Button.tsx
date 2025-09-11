// frontend/src/components/common/Button.tsx

interface ButtonProps {
  onClick: () => void;
  text: string;
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({ 
  onClick, 
  text, 
  className = '',
  type = 'button'
}: ButtonProps) {
  const baseClasses = "w-full py-3 rounded-lg font-bold cursor-pointer transition-colors whitespace-nowrap";

  return (
    <button type={type} onClick={onClick} className={`${baseClasses} ${className}`}>
      {text}
    </button>
  );
}