import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { Loader } from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { ADDTOCART, REMOVEFROMCART } from "../Cart/CartSlice";

export const ProductDetails = ()=>{
    let disptach = useDispatch()
    let [productD,setProductD] = useState({})

    let {id} = useParams()
    console.log(id);

    useEffect(()=>{
        async function dataApi() {
            let {data} = await axios.get(`https://dummyjson.com/products/${id}`)
            console.log(data);
            setProductD(data)
        }
        dataApi()
    },[])
    
    return(
        <>
       <div className="container mt-5 mb-5">
            <div className="row">
               
                  {
                    Object.keys(productD.length>0) ? 
                    <>
                        <div className="row shadow">
                            <div className="col-8 p-4">
                                <img src={productD.thumbnail} className="shadow " style={{height:'500px', objectFit:'contain'}} alt="" />
                            </div>
                            <div className="col-4">
                                <h1>{productD.title}</h1>
                                <p>{productD.description}</p>
                                <mark>RS:{productD.price} </mark> <b> Ratting:{productD.rating}</b>
                                <br />
                                <button className="btn btn-primary m-5" onClick={()=>disptach(ADDTOCART({...productD,quantity:1}))}>Add to cart</button>
                                <button className="btn btn-danger"      onClick={()=>disptach(REMOVEFROMCART(productD.id))}>Remove</button>
                            </div>
                        </div>
                    </> :

                    <><Loader />
                    </>
                  }
              
            </div>
       </div>
        </>
    )
}