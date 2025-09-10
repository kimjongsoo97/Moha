// frontend/src/components/common/movieList/RowMovieCard.tsx

interface RowMovieCardProps {
  title: string;
  url: string;
  onClick: () => void;
  className?: string;
}

export default function RowMovieCard({ title, url, onClick, className = '' }: RowMovieCardProps) {
  return (
    <div 
      className={`flex-shrink-0 w-32 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="aspect-[2/3] rounded-lg overflow-hidden mb-2">
        <img 
          src={url} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
        {title}
      </h3>
    </div>
  );
}