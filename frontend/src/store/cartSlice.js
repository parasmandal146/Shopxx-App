import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    // items: [{ id, title, price, thumbnail, quantity, finalPrice }]
    items: [],
  },
  reducers: {
    // ── 1. Add to cart ────────────────────────────────────────────────────────
    addToCart(state, { payload: product }) {
      const exists = state.items.find((i) => i.id === product.id);
      if (!exists) {
        state.items.push({
          id:         product.id,
          title:      product.title,
          price:      product.price,
          finalPrice: +(product.price * (1 - product.discountPercentage / 100)).toFixed(2),
          thumbnail:  product.thumbnail,
          brand:      product.brand,
          quantity:   1,
        });
      }
    },

    // ── 2. Increase quantity ──────────────────────────────────────────────────
    increaseQty(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (item) item.quantity += 1;
    },

    // ── 3. Decrease quantity (remove when hits 0) ─────────────────────────────
    decreaseQty(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      if (item.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        item.quantity -= 1;
      }
    },

    // ── 4. Remove a single item completely ───────────────────────────────────
    removeFromCart(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },

    // ── 5. Clear entire cart ──────────────────────────────────────────────────
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, increaseQty, decreaseQty, removeFromCart, clearCart } = cartSlice.actions;

// ── Selectors ─────────────────────────────────────────────────────────────────
export const selectCartItems      = (state) => state.cart.items;
export const selectCartCount      = (state) => state.cart.items.reduce((s, i) => s + i.quantity, 0);
export const selectCartTotal      = (state) => state.cart.items.reduce((s, i) => s + i.finalPrice * i.quantity, 0);
export const selectItemInCart     = (id) => (state) => state.cart.items.find((i) => i.id === id);

export default cartSlice.reducer;
