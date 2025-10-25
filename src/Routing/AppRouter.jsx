import { Route, Routes } from "react-router-dom"
import { Home } from "../Pages/Home"
import { Products } from "../Pages/Products"
import { Cart } from "../Pages/Cart"
import { Authentication } from "../Pages/Authentication"
import { UserList } from "../Pages/UserList"
import { ProductDetails } from "../Features/Products/ProductDetails"
 

export const AppRouter = ()=>{
    return(
        <>
        <Routes >
            <Route path="/index" element={<Home />}/>
            <Route path="/products" element={<Products />} />
             <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/" element={<Authentication />} />
            <Route path="/userlist" element={<UserList />} />
         
 
        </Routes>
        </>
    )
}