import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "../types";

interface CartState {
  items: CartItem[];
}

type CartAction =
  | {
      type: "ADD_TO_CART";
      payload: {
        product: Product;
        color: string;
        size: string;
        quantity: number;
      };
    }
  | {
      type: "REMOVE_FROM_CART";
      payload: { productId: string; color: string; size: string };
    }
  | {
      type: "UPDATE_QUANTITY";
      payload: {
        productId: string;
        color: string;
        size: string;
        quantity: number;
      };
    }
  | { type: "CLEAR_CART" };

interface CartContextType extends CartState {
  addToCart: (
    product: Product,
    color: string,
    size: string,
    quantity: number
  ) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateQuantity: (
    productId: string,
    color: string,
    size: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, color, size, quantity } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.color === color &&
          item.size === size
      );
      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
        };
        return { items: newItems };
      }
      return {
        items: [...state.items, { product, color, size, quantity }],
      };
    }
    case "REMOVE_FROM_CART": {
      const { productId, color, size } = action.payload;
      return {
        items: state.items.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.color === color &&
              item.size === size
            )
        ),
      };
    }
    case "UPDATE_QUANTITY": {
      const { productId, color, size, quantity } = action.payload;
      if (quantity < 1) return state;
      return {
        items: state.items.map((item) =>
          item.product.id === productId &&
          item.color === color &&
          item.size === size
            ? { ...item, quantity }
            : item
        ),
      };
    }
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, () => {
    try {
      const stored = localStorage.getItem("cart");
      return stored ? JSON.parse(stored) : { items: [] };
    } catch {
      return { items: [] };
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state));
  }, [state]);

  const addToCart = (
    product: Product,
    color: string,
    size: string,
    quantity: number
  ) => {
    dispatch({ type: "ADD_TO_CART", payload: { product, color, size, quantity } });
  };

  const removeFromCart = (productId: string, color: string, size: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: { productId, color, size } });
  };

  const updateQuantity = (
    productId: string,
    color: string,
    size: string,
    quantity: number
  ) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { productId, color, size, quantity },
    });
  };

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const cartTotal = state.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const cartCount = state.items.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
