import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Check, Package } from "lucide-react";
import ImageGallery from "../components/product/ImageGallery";
import ColorSelector from "../components/product/ColorSelector";
import SizeSelector from "../components/product/SizeSelector";
import ProductCard from "../components/product/ProductCard";
import Button from "../components/ui/Button";
import Rating from "../components/ui/Rating";
import Badge from "../components/ui/Badge";
import QuantitySelector from "../components/ui/QuantitySelector";
import { ProductDetailsSkeleton } from "../components/ui/Skeleton";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils";
import productsData from "../data/products.json";
import type { Product } from "../types";

const typedProducts: Product[] = productsData as unknown as Product[];

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setAddedToCart(false);
    const timer = setTimeout(() => {
      const found = typedProducts.find((p) => p.id === id) ?? null;
      setProduct(found);
      if (found) {
        setSelectedColor(found.colors[0]?.name ?? "");
        setSelectedSize(found.sizes[0] ?? "");
        setQuantity(1);
      }
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, selectedColor, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = product
    ? typedProducts.filter(
        (p) => p.category === product.category && p.id !== product.id
      )
    : [];

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-surface dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductDetailsSkeleton />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-surface dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Package className="w-20 h-20 text-gray-300 dark:text-gray-600 mb-6" />
            <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
              Product Not Found
            </h2>
            <p className="text-text-secondary dark:text-gray-400 mb-8 max-w-md">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentImages = product.images[selectedColor] ?? product.images[product.colors[0]?.name ?? ""] ?? [];

  return (
    <div className="min-h-screen pt-20 pb-16 bg-surface dark:bg-surface-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 py-4 text-sm">
          <Link
            to="/"
            className="text-text-secondary dark:text-gray-400 hover:text-primary transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-text-secondary" />
          <Link
            to="/"
            className="text-text-secondary dark:text-gray-400 hover:text-primary transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-4 h-4 text-text-secondary" />
          <span className="text-text-primary dark:text-white font-medium truncate">
            {product.name}
          </span>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ImageGallery
              images={currentImages}
              productName={product.name}
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-text-secondary dark:text-gray-400 uppercase tracking-wider">
                  {product.brand}
                </p>
                <h1 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-white leading-tight">
                  {product.name}
                </h1>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                {product.discount && (
                  <Badge variant="sale">-{product.discount}%</Badge>
                )}
                {product.isNew && <Badge variant="new">NEW</Badge>}
              </div>
            </div>

            <Rating
              rating={product.rating}
              reviewCount={product.reviewCount}
            />

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-text-primary dark:text-white">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-text-secondary dark:text-gray-500 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
              {product.discount && product.originalPrice && (
                <span className="text-sm font-semibold text-red-500">
                  Save {formatCurrency(product.originalPrice - product.price)}
                </span>
              )}
            </div>

            <p className="text-text-secondary dark:text-gray-400 leading-relaxed">
              {product.description}
            </p>

            <hr className="border-border dark:border-gray-800" />

            {/* Color Selection */}
            <ColorSelector
              colors={product.colors}
              selectedColor={selectedColor}
              onChange={setSelectedColor}
            />

            {/* Size Selection */}
            {product.sizes.length > 0 && product.sizes[0] !== "One Size" && (
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onChange={setSelectedSize}
              />
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
              <QuantitySelector
                quantity={quantity}
                onChange={setQuantity}
              />
              <Button
                size="lg"
                className="w-full sm:w-auto min-w-[200px]"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {addedToCart ? (
                  <span className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    Added to Cart
                  </span>
                ) : !product.inStock ? (
                  "Out of Stock"
                ) : (
                  `Add to Cart — ${formatCurrency(product.price * quantity)}`
                )}
              </Button>
            </div>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-text-secondary dark:text-gray-400 rounded-full capitalize"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border dark:border-gray-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-text-primary dark:text-white">
                  You May Also Like
                </h2>
                <p className="text-text-secondary dark:text-gray-400 mt-1">
                  More from {product.category}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
