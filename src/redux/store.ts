import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cartSlice";
import {persistReducer} from "redux-persist"
import storage from "redux-persist/lib/storage"

//! We will not do this
//! This is a global variable so we will avoid this
// const store = configureStore({});
const persistOptions = {
  key: "cart",
  storage
}
const persistedCart = persistReducer(_ , cartReducer)

export const makeStore = () => {
  return configureStore({
    reducer: {
      cart: cartReducer,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];