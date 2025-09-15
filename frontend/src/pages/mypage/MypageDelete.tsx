import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import BackButton from '../../components/common/BackButton';
import DeleteForm from '../../components/container/DeleteForm';

export default function DeleteAccount() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6 relative">
        <BackButton />
        <DeleteForm onCancel={handleCancel} />
      </div>

      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}