
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import type { ReactNode } from 'react';
import type { CartItem } from '../types';

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (hotelId: number) => void;
  removeFromCart: (hotelId: number) => void;
  updateNights: (hotelId: number, nights: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cartItems');

    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(hotelId: number) {
    setCartItems((currentItems) => {
      const alreadyAdded = currentItems.some(
        (item) => item.hotelId === hotelId
      );

      if (alreadyAdded) {
        return currentItems;
      }

      return [...currentItems, { hotelId, nights: 1 }];
    });
  }

  function removeFromCart(hotelId: number) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.hotelId !== hotelId)
    );
  }

  function updateNights(hotelId: number, nights: number) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.hotelId === hotelId
          ? { ...item, nights: Math.max(1, nights) }
          : item
      )
    );
  }

  function clearCart() {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateNights,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}
