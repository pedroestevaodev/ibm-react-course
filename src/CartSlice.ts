import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartState, PlantProduct } from './types';

const initialState: CartState = {
  cart: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<PlantProduct>) => {
      const alreadyAdded = state.cart.find((item) => item.id === action.payload.id);
      if (alreadyAdded) {
        return;
      }

      state.cart.push({
        ...action.payload,
        quantity: 1,
      });
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    incProduct: (state, action: PayloadAction<number>) => {
      const product = state.cart.find((item) => item.id === action.payload);
      if (product) {
        product.quantity += 1;
      }
    },
    decProduct: (state, action: PayloadAction<number>) => {
      const product = state.cart.find((item) => item.id === action.payload);
      if (!product) {
        return;
      }

      if (product.quantity > 1) {
        product.quantity -= 1;
      } else {
        state.cart = state.cart.filter((item) => item.id !== action.payload);
      }
    },
  },
});

export const { addItem, removeItem, incProduct, decProduct } = cartSlice.actions;
export default cartSlice.reducer;
