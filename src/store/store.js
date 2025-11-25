//Create our redux store here

import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productSlice";
import cartReducer from "./cartSlice";
const store = configureStore({
    reducer:{
        cart: cartReducer,
        products: productsReducer
    }
})
export default store;