import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./ReduxSlice";

const appstore = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default appstore;
