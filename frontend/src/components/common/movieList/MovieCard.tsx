

interface MovieCardProps {
  id: string;
  title: string;
  posterUrl: string;
  showTitle?: boolean;
  onClick?: () => void;
}

export default function MovieCard({ id, title, posterUrl, showTitle = true, onClick }: MovieCardProps) {
  return (
    <div className="flex-shrink-0 cursor-pointer w-24 md:w-32" onClick={onClick}>
      <div className="w-24 h-36 md:w-32 md:h-48 bg-gray-200 rounded-lg overflow-hidden mb-2">
        <img 
          src={posterUrl}
          alt={title}
          className="w-full h-full object-cover object-top"
        />
      </div>
      {showTitle && (
        <p className="text-xs md:text-sm text-gray-800 text-center px-1 leading-tight">
          {title}
        </p>
      )}
    </div>
  );
}
