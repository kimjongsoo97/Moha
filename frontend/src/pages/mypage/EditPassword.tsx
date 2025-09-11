import { useNavigate } from 'react-router-dom';
import BackButton from '../../components/common/BackButton';
import PasswordForm from '../../components/container/PasswordForm';

export default function ChangePassword() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-6 relative">
        <BackButton />
        <PasswordForm />
      </div>
    </div>
  );
}
