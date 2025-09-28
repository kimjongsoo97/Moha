interface FilterButtonProps {
  genre: string;
  isSelected: boolean;
  onClick: (genre: string) => void;
}

export default function FilterButton({ genre, isSelected, onClick }: FilterButtonProps) {
  return (
    <button
      onClick={() => onClick(genre)}
      className={`px-3 py-1 font-medium rounded-full text-sm whitespace-nowrap transition-colors
        ${isSelected ? "bg-custom-red text-white" : "bg-grayscale-20 text-grayscale-40 hover:bg-gray-200"}`}
    >
      {genre}
    </button>
  );
}
