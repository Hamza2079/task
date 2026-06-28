import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import QuantitySelector from "../ui/QuantitySelector";
import { formatCurrency } from "../../utils";
import type { CartItem as CartItemType } from "../../types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const imageSrc = item.product.images[item.color]?.[0] ?? "";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="flex gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
        <img
          src={imageSrc}
          alt={item.product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-text-primary dark:text-white truncate">
              {item.product.name}
            </h4>
            <p className="text-xs text-text-secondary dark:text-gray-400 mt-0.5">
              {item.color} &middot; {item.size}
            </p>
          </div>
          <button
            onClick={onRemove}
            className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors cursor-pointer"
            type="button"
            aria-label={`Remove ${item.product.name} from cart`}
          >
            <Trash2 className="w-4 h-4 text-red-400 hover:text-red-500" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <QuantitySelector
            quantity={item.quantity}
            onChange={onUpdateQuantity}
          />
          <span className="text-sm font-bold text-text-primary dark:text-white">
            {formatCurrency(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
