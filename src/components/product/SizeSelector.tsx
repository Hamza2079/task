interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string;
  onChange: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  selectedSize,
  onChange,
}: SizeSelectorProps) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-medium text-text-primary dark:text-white">
        Size: <span className="text-text-secondary">{selectedSize}</span>
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onChange(size)}
            className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
              selectedSize === size
                ? "bg-primary text-white shadow-lg shadow-primary/25"
                : "bg-gray-100 dark:bg-gray-800 text-text-primary dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 border border-border dark:border-gray-700"
            }`}
            type="button"
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
