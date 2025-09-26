interface InfoNoticeProps {
  children: React.ReactNode;
}

export default function InfoNotice({ children }: InfoNoticeProps) {
  return (
    <div className="flex items-center mb-4 gap-4 rounded-xl bg-grayscale-10 p-5">
      <i className="ri-error-warning-line text-grayscale-40 text-lg" />
      <p className="text-sm text-grayscale-40">{children}</p>
    </div>
  );
}
