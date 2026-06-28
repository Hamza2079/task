import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Truck, Shield, RotateCcw } from "lucide-react";
import ProductCard from "../components/product/ProductCard";
import Button from "../components/ui/Button";
import { ProductCardSkeleton } from "../components/ui/Skeleton";
import productsData from "../data/products.json";
import type { Product } from "../types";

const typedProducts: Product[] = productsData as unknown as Product[];

const categories = [
  { name: "All", icon: "✨" },
  { name: "Sneakers", icon: "👟" },
  { name: "Apparel", icon: "👕" },
  { name: "Accessories", icon: "🕶️" },
  { name: "Electronics", icon: "⚡" },
];

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On orders over $50",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    desc: "100% secure checkout",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "30-day return policy",
  },
  {
    icon: Sparkles,
    title: "Premium Quality",
    desc: "Curated products",
  },
];

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const featured = typedProducts.filter((p) => p.isFeatured);
  const newArrivals = typedProducts.filter((p) => p.isNew);

  const filteredProducts =
    activeCategory === "All"
      ? typedProducts
      : typedProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-blue-50 via-white to-slate-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl dark:bg-blue-500/5" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                New Season Collection
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary dark:text-white leading-tight mb-4">
                Discover Your{" "}
                <span className="text-primary">Perfect Style</span>
              </h1>
              <p className="text-lg text-text-secondary dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
                Shop the latest trends in fashion, accessories, and electronics.
                Premium quality products curated just for you.
              </p>
              <div className="flex items-center gap-3">
                <Button size="lg">
                  Shop Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="lg">
                  View Collection
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="aspect-square max-w-lg mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop&auto=format"
                  alt="Featured Product"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card dark:bg-card-dark rounded-xl p-3 shadow-lg">
                <p className="text-xs text-text-secondary">Starting from</p>
                <p className="text-lg font-bold text-primary">$74.99</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-card dark:bg-card-dark border-y border-border dark:border-gray-800 overflow-hidden">
        {/* Mobile: animated scrolling marquee */}
        <div className="md:hidden py-5 relative">
          <div className="flex animate-marquee gap-8 w-max">
            {[...features, ...features].map((feat, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 flex-shrink-0"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feat.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-text-primary dark:text-white whitespace-nowrap">
                    {feat.title}
                  </p>
                  <p className="text-xs text-text-secondary dark:text-gray-400 whitespace-nowrap">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Desktop: static 4-col grid */}
        <div className="hidden md:block max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-6 py-8">
            {features.map((feat) => (
              <div key={feat.title} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feat.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary dark:text-white">
                    {feat.title}
                  </p>
                  <p className="text-xs text-text-secondary dark:text-gray-400">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Categories */}
      <section className="py-8 bg-surface dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.name
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "bg-card dark:bg-card-dark text-text-secondary dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-border dark:border-gray-700"
                }`}
                type="button"
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 pb-16 bg-surface dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {Array.from({ length: 8 }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-lg font-semibold text-text-primary dark:text-white mb-1">
                No products found
              </p>
              <p className="text-sm text-text-secondary">
                Try selecting a different category
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Section */}
      {featured.length > 0 && (
        <section className="py-16 bg-card dark:bg-card-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-white">
                  Featured Products
                </h2>
                <p className="text-text-secondary dark:text-gray-400 mt-1">
                  Curated picks you'll love
                </p>
              </div>
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 bg-surface dark:bg-surface-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-white">
                  New Arrivals
                </h2>
                <p className="text-text-secondary dark:text-gray-400 mt-1">
                  Fresh drops just landed
                </p>
              </div>
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Promo Banner */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-primary to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get 20% Off Your First Order
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-lg mx-auto">
              Subscribe to our newsletter and receive exclusive offers, new
              arrivals, and insider access.
            </p>
            <div className="flex items-center justify-center">
              <div className="flex w-full max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3.5 text-sm bg-white/10 border border-white/20 text-white placeholder-blue-200 rounded-l-xl outline-none focus:bg-white/15 transition-colors"
                />
                <button
                  className="px-6 py-3.5 bg-white text-primary font-semibold rounded-r-xl hover:bg-gray-100 transition-colors cursor-pointer"
                  type="button"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
