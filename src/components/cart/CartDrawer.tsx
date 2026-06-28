import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import CartItem from "./CartItem";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, cartTotal, cartCount, removeFromCart, updateQuantity } =
    useCart();

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md z-50 bg-card dark:bg-card-dark shadow-2xl flex flex-col"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between p-4 border-b border-border dark:border-gray-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="text-lg font-bold text-text-primary dark:text-white">
                  Cart ({cartCount})
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl cursor-pointer"
                type="button"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
                  <p className="text-lg font-semibold text-text-primary dark:text-white mb-1">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-text-secondary dark:text-gray-400">
                    Add some products to get started
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <CartItem
                    key={`${item.product.id}-${item.color}-${item.size}`}
                    item={item}
                    onUpdateQuantity={(quantity) =>
                      updateQuantity(
                        item.product.id,
                        item.color,
                        item.size,
                        quantity
                      )
                    }
                    onRemove={() =>
                      removeFromCart(item.product.id, item.color, item.size)
                    }
                  />
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border dark:border-gray-800 p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text-secondary dark:text-gray-400">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold text-text-primary dark:text-white">
                    {formatCurrency(cartTotal)}
                  </span>
                </div>
                <p className="text-xs text-text-secondary dark:text-gray-500">
                  Shipping calculated at checkout
                </p>
                <Button className="w-full" size="lg">
                  Checkout &mdash; {formatCurrency(cartTotal)}
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
