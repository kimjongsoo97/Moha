import { useNavigate } from 'react-router-dom';
import SignupForm from '../../components/container/SignupForm';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-white">
      <SignupForm />
    </div>
  );
}
