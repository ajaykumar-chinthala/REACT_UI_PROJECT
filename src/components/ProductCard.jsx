
import { useState } from "react";


export default function ProductCard({name,price,image,desc,rating,inStock,addToCart}){
    const[cartCount,setCartCount]=useState(0);
    function addToCartN(){
        setCartCount(cartCount+1);
        addToCart();
    }

    return(
        <>
        <div className="card">
            <h1>Product details</h1>
            <img src={image} alt="img" />
            <div className="card-details">
                <h2>{name.slice(0,18)}..</h2>
                <h3>
                    Description: {desc.slice(0,40).split(" ").map(word =>
                      word ? word[0].toUpperCase() + word.slice(1) : word
                    ).join(" ")}..
                </h3>
                <h3>Price : ₹{price}.Rs</h3>
                <h3>ProductCount : {cartCount}</h3>
                <h3>Rating :★{rating}</h3>
            </div>
            {inStock ? (<button onClick={addToCartN}>Add To Cart</button>):(<p>Out Of Stock</p>)}
             
        </div>
        </>
    )
}