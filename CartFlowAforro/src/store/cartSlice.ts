import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Product } from '../types';
import { INITIAL_CART_ITEMS } from '../data/dummyData';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: INITIAL_CART_ITEMS,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(
      state,
      action: PayloadAction<{ product: Product; optionId?: string }>,
    ) {
      const existing = state.items.find(
        i => i.product.id === action.payload.product.id,
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          product: action.payload.product,
          quantity: 1,
          selectedOptionId: action.payload.optionId,
        });
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.product.id !== action.payload);
    },
    updateQuantity(
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) {
      const item = state.items.find(
        i => i.product.id === action.payload.productId,
      );
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter(
            i => i.product.id !== action.payload.productId,
          );
        } else {
          item.quantity = action.payload.quantity;
        }
      }
    },
    updateOption(
      state,
      action: PayloadAction<{ productId: string; optionId: string }>,
    ) {
      const item = state.items.find(
        i => i.product.id === action.payload.productId,
      );
      if (item) {
        item.selectedOptionId = action.payload.optionId;
        const option = item.product.options?.find(
          o => o.id === action.payload.optionId,
        );
        if (option) {
          item.product = {
            ...item.product,
            price: option.price,
            originalPrice: option.originalPrice,
          };
        }
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, updateOption, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
