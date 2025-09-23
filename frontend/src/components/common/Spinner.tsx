type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  overlay?: boolean; // true면 화면 덮는 오버레이
  tip?: string; // "불러오는 중..." 같은 문구
  className?: string;
};

const sizeMap = {
  sm: "w-6 h-6 border-2",
  md: "w-10 h-10 border-4",
  lg: "w-14 h-14 border-4",
};

export default function Spinner({ size = "md", overlay = false, tip, className = "" }: SpinnerProps) {
  const spin = (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div aria-busy="true" aria-live="polite" className={`rounded-full border-gray-200 border-t-custom-red animate-spin ${sizeMap[size]}`} />
      {tip && <p className="text-sm text-gray-600">{tip}</p>}
    </div>
  );

  if (!overlay) return spin;

  return <div className="fixed inset-0 z-[999] flex items-center justify-center bg-white/60 backdrop-blur-[2px]">{spin}</div>;
}
