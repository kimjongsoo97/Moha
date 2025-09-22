import Logo from "@/assets/moha_logo.svg?react";

export default function Footer() {
  return (
    <footer className="py-8 px-4 mt-auto pb-20">
      <div className="max-w-3xl mx-auto">
        <hr className="mb-6" />
        <div className=" flex flex-col gap-3 text-center mb-10">
          <span className="text-sm text-gray-400">ⓒ 2025 Mohacinema All Rights Reserved.</span>
          <Logo className="mx-auto h-5 w-auto text-grayscale-40" draggable={false} aria-label="MohaCinema" role="img" />
        </div>
      </div>
    </footer>
  );
}
