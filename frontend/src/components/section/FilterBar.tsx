import FilterButton from "../common/FilterButton";
import { useDragScroll } from "../../hooks/useDragScroll";

interface FilterBarProps {
  genres: string[];
  selectedGenres: string[];
  onGenreClick: (genre: string) => void;
  variant?: "wrap" | "scroll";
}

export default function FilterBar({ genres, selectedGenres, onGenreClick, variant = "wrap" }: FilterBarProps) {
  if (variant === "scroll") {
    const { ref: scrollRef, onClickCapture, onMouseDownCapture, onWheel } = useDragScroll<HTMLDivElement>(8);

    return (
      <div className="relative border-b border-gray-100">
        {/* 좌우 그라디언트 */}
        <div className="absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-white pointer-events-none z-10" />
        <div className="absolute top-0 right-0 bottom-0 w-6 bg-gradient-to-l from-white pointer-events-none z-10" />

        <div
          ref={scrollRef}
          onMouseDownCapture={onMouseDownCapture}
          onClickCapture={onClickCapture}
          onWheel={onWheel}
          className="max-w-4xl mx-auto overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
        >
          <div className="flex gap-2 flex-nowrap px-4 py-4">
            {genres.map((genre, idx) => (
              <div key={genre} className={`${idx === 0 ? "pl-2" : ""} ${idx === genres.length - 1 ? "pr-2" : ""}`}>
                <FilterButton genre={genre} isSelected={selectedGenres.includes(genre)} onClick={() => onGenreClick(genre)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Wrap variant (PC)
  return (
    <div className="border-gray-100 w-full">
      <div className="max-w-4xl px-7 py-5">
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <FilterButton key={genre} genre={genre} isSelected={selectedGenres.includes(genre)} onClick={() => onGenreClick(genre)} />
          ))}
        </div>
      </div>
    </div>
  );
}
