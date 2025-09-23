import { useEffect, useState } from "react";

export default function TopButton({ threshold = 280, bottom = "6rem" }: { threshold?: number; bottom?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let t = false;
    const onScroll = () => {
      if (t) return;
      t = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > threshold);
        t = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return (
    <button
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={[
        "fixed z-50 w-10 h-10 md:w-12 md:h-12 rounded-full shadow-md",
        "bg-white border border-custom-red text-custom-red hover:bg-custom-red hover:text-white",
        "flex items-center justify-center transition-all duration-200",
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-2 pointer-events-none",
      ].join(" ")}
      style={{
        bottom,
        right: "max(16px, calc((100vw - 42rem) / 2 + 16px))",
      }}
    >
      <i className="ri-arrow-up-line text-xl md:text-2xl" />
    </button>
  );
}
