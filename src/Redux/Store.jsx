import { configureStore } from "@reduxjs/toolkit";
import cartOper from '../Features/Cart/CartSlice'
export default configureStore({
    reducer:{
        cart:cartOper
    }
})