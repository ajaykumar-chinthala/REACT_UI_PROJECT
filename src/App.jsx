import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";
import Mat from "./components/Mat";
import Prds from "./data/Prds.js";
import { useState } from "react";


function App(){
  const[count,cartCount]=useState(0);
  const[Search,setSearch]=useState("");
  const Filterde_prd=Prds.filter(prd=>prd.name.toLocaleLowerCase().includes(Search.toLocaleLowerCase()))
  function addToCart(){
    cartCount(count+1)
  }
  return(
    <>
      <Navbar cartCount={count}/>
      <Mat/>
      <div className="search">
        <input type="text" value={Search} 
                    onChange={(e)=>setSearch(e.target.value)} 
                     placeholder="Search The products..."/>
      </div>
      <div className="cont">
        {
        Filterde_prd.map((prds,index)=>{
          return <ProductCard key={index} name={prds.name} price={prds.price} desc={prds.desc} image={prds.image} rating={prds.rating} inStock={prds.inStock} addToCart={addToCart}/>
        })
       }

      </div>
       
    
    
    </>
  )
}

export default App;