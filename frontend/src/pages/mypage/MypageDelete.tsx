import { useNavigate } from 'react-router-dom';
import BackButton from '../../components/common/BackButton';
import DeleteForm from '../../components/container/DeleteForm';

export default function DeleteAccount() {
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-6 relative">
        <BackButton />
        <DeleteForm onCancel={handleCancel} />
      </div>
    </div>
  );
}
