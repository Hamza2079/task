import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, ShoppingCart, Menu } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import MobileNav from "./MobileNav";
import CartDrawer from "../cart/CartDrawer";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenCart = () => setIsCartOpen(true);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          isScrolled
            ? "glass shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileNavOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl cursor-pointer"
                type="button"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link to="/" className="flex items-center gap-2">
                <span className="text-xl font-bold text-text-primary dark:text-white hidden sm:block">
                  Shopy
                </span>
              </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-8">
              <Link
                to="/"
                className="text-sm font-medium text-text-primary dark:text-white hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                to="/"
                className="text-sm font-medium text-text-secondary dark:text-gray-400 hover:text-primary transition-colors"
              >
                Shop
              </Link>
              <Link
                to="/"
                className="text-sm font-medium text-text-secondary dark:text-gray-400 hover:text-primary transition-colors"
              >
                Categories
              </Link>
              <Link
                to="/"
                className="text-sm font-medium text-text-secondary dark:text-gray-400 hover:text-primary transition-colors"
              >
                Sale
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                type="button"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-text-secondary" />
                )}
              </button>
              <button
                onClick={handleOpenCart}
                className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                type="button"
                aria-label={`Open cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
              >
                <ShoppingCart className="w-5 h-5 text-text-primary dark:text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center bg-primary text-white text-[10px] font-bold rounded-full">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        onOpenCart={handleOpenCart}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
