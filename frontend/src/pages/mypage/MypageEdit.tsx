import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import BackButton from '../../components/common/BackButton';
import MyPageEditForm from '../../components/container/MyPageEditForm';

export default function EditProfile() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6 relative">
        <BackButton />
        <MyPageEditForm />
      </div>

      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}