import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PreferenceIntro from "../../components/section/PreferenceIntro";
import { getOnboardingStatus } from "@/apis/testApi";
import Button from "../../components/common/Button";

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
      <div className="max-w-md mx-auto px-6 py-20">
        <div className="text-center">
          <PreferenceIntro />
          <Button
            onClick={handleStartTest}
            text="테스트 시작하기"
            variant="primary"
          />
        </div>
      </div>
    </div>
  );
}
