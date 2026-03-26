import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
  id: number;
  name: string;
  price: number;
  img: any;
  size: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find(
        (item) =>
          item.id === action.payload.id && item.size === action.payload.size,
      );

      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push(action.payload);
      }
    },

    removeFromCart: (
      state,
      action: PayloadAction<{ id: number; size: string }>,
    ) => {
      state.items = state.items.filter(
        (item) =>
          !(item.id === action.payload.id && item.size === action.payload.size),
      );
    },

    updateQty: (
      state,
      action: PayloadAction<{ id: number; size: string; qty: number }>,
    ) => {
      const item = state.items.find(
        (i) => i.id === action.payload.id && i.size === action.payload.size,
      );

      if (item) {
        item.qty = action.payload.qty > 0 ? action.payload.qty : 1;
      }
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
