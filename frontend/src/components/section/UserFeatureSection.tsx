// frontend/src/components/section/UserFeatureSection.tsx

interface UserFeatureSectionProps {
  items: string[];
  className?: string;
}

export default function UserFeatureSection({ items, className = '' }: UserFeatureSectionProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <h3 className="text-lg font-bold text-gray-900 mb-3">나의 특징</h3>
      <div className="grid grid-cols-2 gap-2">
        {items.map((item, index) => (
          <div key={index} className="bg-blue-50 text-blue-800 px-3 py-2 rounded-lg text-sm text-center">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
