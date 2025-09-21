import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import MyPageEditForm from '../../components/container/MyPageEditForm';

export default function MypageEdit() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <PageHeader title="정보 수정" onBackClick={() => navigate(-1)} />
      <div className="mx-auto pt-[80px] w-full max-w-lg px-6 py-12">
        <MyPageEditForm />
      </div>
    </div>
  );
}
