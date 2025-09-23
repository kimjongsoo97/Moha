// frontend/src/pages/NotFoundPage.tsx

import ErrorImage from "../assets/없어모하.png";

export default function NotFound() {
  return (
    <div className="w-full flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-5xl md:text-5xl font-semibold text-custom-darkgray">404</h1>
      <img
        src={ErrorImage}
        alt="에러 페이지 안내 이미지"
        className="w-full max-w-[400px] mt-8 w-64 md:w-80"
      />
      <h1 className="text-2xl md:text-3xl font-semibold mt-6">
        요청하신 페이지가 <br/>존재하지 않거나 <br/> 이동되었을 수 있습니다.
      </h1>
      <p className="mt-4 text-xl md:text-2xl text-custoom-darkgray">
        하단 바를 통해 <br/> 다양한 기능을 사용해보세요.
      </p>
    </div>
  );
}
