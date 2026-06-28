import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, Check } from "lucide-react";
import Badge from "../ui/Badge";
import Rating from "../ui/Rating";
import { formatCurrency } from "../../utils";
import { useCart } from "../../context/CartContext";
import type { Product } from "../../types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();
  const firstColor = product.colors[0]?.name ?? "";
  const imageSrc = product.images[firstColor]?.[0] ?? "";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    const defaultColor = product.colors[0]?.name ?? "";
    const defaultSize = product.sizes[0] ?? "";
    addToCart(product, defaultColor, defaultSize, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-3">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&auto=format";
            }}
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.discount && (
              <Badge variant="sale">-{product.discount}%</Badge>
            )}
            {product.isNew && <Badge variant="new">NEW</Badge>}
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/20 flex items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center shadow-lg"
            >
              <Eye className="w-5 h-5 text-text-primary" />
            </motion.div>
          </motion.div>

          {!product.inStock && (
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-center py-2 text-sm font-medium">
              Out of Stock
            </div>
          )}
        </div>
      </Link>

      <Link to={`/product/${product.id}`}>
        <p className="text-xs font-medium text-text-secondary dark:text-gray-400 uppercase tracking-wider mb-0.5">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-text-primary dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <Rating rating={product.rating} reviewCount={product.reviewCount} />
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-base font-bold text-text-primary dark:text-white">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-text-secondary dark:text-gray-500 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>
      </Link>

      {product.inStock ? (
        <button
          onClick={handleQuickAdd}
          className={`mt-2 w-full py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer border ${
            justAdded
              ? "bg-green-50 border-green-500 text-green-600 dark:bg-green-900/20 dark:border-green-500 dark:text-green-400"
              : "bg-white dark:bg-transparent border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary"
          }`}
          type="button"
          aria-label={`Add ${product.name} to cart`}
        >
          {justAdded ? (
            <span className="flex items-center justify-center gap-1">
              <Check className="w-3.5 h-3.5" /> Added
            </span>
          ) : (
            "Add to cart"
          )}
        </button>
      ) : (
        <button
          disabled
          className="mt-2 w-full py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-600 cursor-not-allowed"
          type="button"
        >
          Out of stock
        </button>
      )}
    </motion.div>
  );
}
