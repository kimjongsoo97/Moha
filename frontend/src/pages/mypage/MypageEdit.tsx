import BackButton from '../../components/common/BackButton';
import MyPageEditForm from '../../components/container/MyPageEditForm';

export default function EditProfile() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-6 relative">
        <BackButton />
        <MyPageEditForm />
      </div>
    </div>
  );
}
