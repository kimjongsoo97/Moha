import { useNavigate } from 'react-router-dom';

export default function BackButton() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <button
      onClick={handleBack}
      className="fixed top-4 left-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center cursor-pointer z-50"
    >
      <i className="ri-arrow-left-line text-white text-lg"></i>
    </button>
  );
}
