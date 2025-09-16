import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PreferenceIntro from "../../components/section/PreferenceIntro";
import { getOnboardingStatus } from "@/apis/testApi";

export default function PreferenceTestPreview() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"GUEST" | "CREATE" | "UPDATE" | null>(null);

  useEffect(() => {
    getOnboardingStatus().then((res) => {
      setStatus(res.data.data.status);
      console.log("@@@@@@@@@@@@@@@@@@@@@@@@")
      console.log(res.data.data.status)
      console.log("@@@@@@@@@@@@@@@@")
    });
  }, []);

  const handleStartTest = () => {
    
    navigate("/test/question", { state: { status } }); // status 전달
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto px-6 py-12">
        <div className="text-center">
          <PreferenceIntro />
          <button
            onClick={handleStartTest}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
          >
            테스트 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
