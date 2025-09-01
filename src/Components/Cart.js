import React, { useState,useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { CartItem } from './CartItem';

export const Cart = () => {
  const{cart}=useSelector((state)=>state);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    let calculatedPrice = 0;
    cart.forEach((item) => {
      calculatedPrice += item.price;
    });
    setTotalPrice(calculatedPrice);
  }, [cart]);

  return (
   <div className='w-[100vw] flex flex-row  justify-between'>
     <div className='w-[60%]'>
      {
        cart.length>0 ? (
          <div>
            {
              cart.map((item,index)=>(<CartItem key={item.id} item={item} index={index} />))
            }
          </div>
        ):(
          <div className='w-[100vw] flex flex-col justify-center items-center h-[80vh]'>
           <div className='text-xl text-gray-600 mb-14 fixed'>Your Cart is Empty!</div>
            <div className='mt-14'><button className='w-[200px] px-2 py-3 bg-green-600 rounded-md hover:bg-transparent text-white text-2xl transition duration-300  hover:text-green-600 hover:border-green-600 hover:border-2 ' ><Link to="/">Home Page</Link></button></div>
          </div>
        
        )
      }
    </div>
   {
    cart.length>0 &&
    <div className='w-[40%] ml-40 mt-20 flex flex-col justify-between mb-10'>
    <div> 
        <p className='text-3xl font-medium text-green-800'>Your Cart</p>
        <p className='text-5xl text-green-800 font-semibold mt-2'>Summary</p>
        <p className=' text-2xl font-medium mt-2'>Total Items: <span>{cart.length}</span></p>
        
        </div>
        <div>
          <p className='text-3xl font-medium mb-10 w-[320px] mt-2 '>Total Amount:<span>${totalPrice}</span></p>
          
          <button className='w-[320px] h-[45px] rounded-lg bg-green-700 text-white text-xl mt-2'>Checkout Now</button>
        </div>
        
    </div>
   }
   </div>
  )
}
