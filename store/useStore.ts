
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Appointment, Product } from '../types';

interface StoreState {
  cart: CartItem[];
  addToCart: (product: Product, color: string, size: string) => void;
  removeFromCart: (itemId: string, color: string, size: string) => void;
  updateQuantity: (itemId: string, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  
  appointments: Appointment[];
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
  
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      cart: [],
      addToCart: (product, color, size) => set((state) => {
        const existingItem = state.cart.find(
          (item) => item.id === product.id && item.selectedColor === color && item.selectedSize === size
        );
        if (existingItem) {
          return {
            cart: state.cart.map((item) =>
              item.id === product.id && item.selectedColor === color && item.selectedSize === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1, selectedColor: color, selectedSize: size }] };
      }),
      removeFromCart: (itemId, color, size) => set((state) => ({
        cart: state.cart.filter(
          (item) => !(item.id === itemId && item.selectedColor === color && item.selectedSize === size)
        ),
      })),
      updateQuantity: (itemId, color, size, quantity) => set((state) => ({
        cart: state.cart.map((item) =>
          item.id === itemId && item.selectedColor === color && item.selectedSize === size
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        ),
      })),
      clearCart: () => set({ cart: [] }),

      appointments: [],
      bookAppointment: (appointment) => set((state) => ({
        appointments: [...state.appointments, { 
          ...appointment, 
          id: Math.random().toString(36).substr(2, 9), 
          status: 'pending' 
        }],
      })),

      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

      wishlist: [],
      toggleWishlist: (productId) => set((state) => ({
        wishlist: state.wishlist.includes(productId)
          ? state.wishlist.filter((id) => id !== productId)
          : [...state.wishlist, productId],
      })),
    }),
    {
      name: 'satyam-eyecare-storage',
    }
  )
);
