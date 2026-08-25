import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storageEngine from "redux-persist/lib/storage/index.js"; // explicit ESM-safe path
import cartReducer from "./cartSlice";

// Vite ESM interop: the localStorage engine may land on .default
const storage = storageEngine?.default ?? storageEngine;

// ── Persist config ────────────────────────────────────────────────────────────
const persistConfig = {
  key:       "shopxx-root",   // localStorage key
  storage,
  whitelist: ["cart"],        // only persist the cart slice
};

const rootReducer = combineReducers({
  cart: cartReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

// ── Store ─────────────────────────────────────────────────────────────────────
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // required: suppress redux-persist action serialization warnings
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
