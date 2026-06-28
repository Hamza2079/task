import type { ColorOption } from "../../types";

interface ColorSelectorProps {
  colors: ColorOption[];
  selectedColor: string;
  onChange: (color: string) => void;
}

export default function ColorSelector({
  colors,
  selectedColor,
  onChange,
}: ColorSelectorProps) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-medium text-text-primary dark:text-white">
        Color: <span className="text-text-secondary">{selectedColor}</span>
      </p>
      <div className="flex items-center gap-2.5" role="radiogroup" aria-label="Color selection">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onChange(color.name)}
            className={`w-9 h-9 rounded-full transition-all duration-200 cursor-pointer ${
              selectedColor === color.name
                ? "ring-2 ring-primary ring-offset-2 dark:ring-offset-card-dark scale-110"
                : "ring-1 ring-border dark:ring-gray-600 hover:ring-gray-400"
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
            type="button"
            role="radio"
            aria-checked={selectedColor === color.name}
            aria-label={`Select color: ${color.name}`}
          />
        ))}
      </div>
    </div>
  );
}
