import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCart: () => void;
}

export default function MobileNav({ isOpen, onClose, onOpenCart }: MobileNavProps) {
  const { cartCount } = useCart();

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

  const handleOpenCart = () => {
    onClose();
    onOpenCart();
  };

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
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-72 z-50 bg-card dark:bg-card-dark shadow-2xl"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between p-4 border-b border-border dark:border-gray-800">
              <span className="text-xl font-bold text-primary">Shopy</span>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                type="button"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              <Link
                to="/"
                onClick={onClose}
                className="block px-4 py-3 rounded-xl text-text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                to="/"
                onClick={onClose}
                className="block px-4 py-3 rounded-xl text-text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors"
              >
                Shop All
              </Link>
              <Link
                to="/"
                onClick={onClose}
                className="block px-4 py-3 rounded-xl text-text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors"
              >
                Categories
              </Link>
              <button
                onClick={handleOpenCart}
                className="w-full text-left block px-4 py-3 rounded-xl text-text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors cursor-pointer"
                type="button"
              >
                Cart ({cartCount})
              </button>
            </div>  
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
