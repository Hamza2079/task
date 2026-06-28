import { Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const decrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };

  const increment = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div className="flex items-center gap-0" role="group" aria-label="Quantity selector">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={decrement}
        disabled={quantity <= min}
        className="w-10 h-10 flex items-center justify-center rounded-l-xl border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-text-primary dark:text-white disabled:opacity-40 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        type="button"
        aria-label="Decrease quantity"
      >
        <Minus className="w-4 h-4" />
      </motion.button>
      <div
        className="w-14 h-10 flex items-center justify-center border-t border-b border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-text-primary dark:text-white font-semibold text-sm select-none"
        aria-live="polite"
        aria-label={`Quantity: ${quantity}`}
      >
        {quantity}
      </div>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={increment}
        disabled={quantity >= max}
        className="w-10 h-10 flex items-center justify-center rounded-r-xl border border-border dark:border-gray-700 bg-card dark:bg-gray-800 text-text-primary dark:text-white disabled:opacity-40 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        type="button"
        aria-label="Increase quantity"
      >
        <Plus className="w-4 h-4" />
      </motion.button>
    </div>
  );
}
