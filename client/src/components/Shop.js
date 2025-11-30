import React from 'react'
import { useSelector } from 'react-redux'
import ProductCard from './ProductCard';
import Addproduct from './Addproduct';

function Shop({ping,setping}) {
  const product=useSelector((state)=>state.product.productlist);
 console.log(product);
 
  return (
     <><div>
      <Addproduct ping={ping} setping={setping}/>
     </div>
    <div style={{display:"flex", justifyContent:"space-around", flexWrap:"wrap",padding:" 50px"}}>
      {product?.map((el)=><ProductCard el={el} ping={ping} setping={setping}/>)}
    </div>
    </>
  )
}

export default Shop


