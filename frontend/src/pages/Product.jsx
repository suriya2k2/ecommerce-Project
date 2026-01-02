import React,{useContext} from 'react'
//import all_product from '../components/Assets/all_product'
import { useParams } from 'react-router-dom'
import Breadcrum from '../components/Breadcrums/Breadcrum'
import ProductDisplay from '../components/ProductDisplay/ProductDisplay'
import Popular from '../components/Popular/Popular'
import { Shopcontext } from '../context/Shopcontext'


const Product = () => {

  const {all_product}=useContext(Shopcontext);
  const { productId }= useParams();
  //const product = all_product.find((e)=> e.id===Number(productId));

  console.log(productId+" usepara");
  console.log(all_product.map(p=>p.id))


 const product=all_product.find(item=> item.id===Number(productId));

  return (
    <div>
 <Breadcrum product={product} />
<ProductDisplay product={product }/>
{/*<Popular/>*/}



    </div>
  )
}

export default Product;