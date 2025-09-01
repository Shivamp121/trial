import React from 'react'
import logo from "../assets/logo.png"
import { NavLink,Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';
export const Navbar = () => {
  const{cart}=useSelector((state)=>state);
  return (
    <div className='w-[100%]  bg-slate-900 h-[100px] mt-0 flex items-center'>
      <div className='w-[80%] flex flex-row justify-between mx-auto items-center'>
            <div>
               <Link to="/" > <img src={logo} alt='image' height={120} width={200} /></Link>
            </div>
            <div className=' flex items-center w-[8%] justify-between'>
             <NavLink to="/" className="text-white hover:text-green-500 transition duration-200 ease-in " >Home</NavLink>
              <div className='w-6'>
               <div className='relative'> <Link to="/Cart" ><FaShoppingCart className='text-white hover:text-green-500 transition duration-200 ease-in relative text-xl ' />
               </Link>
               {
                cart.length>0 && <span className='absolute -top-1 -right-2 bg-green-600 w-5 h-5 text-xs flex justify-center items-center animate-bounce rounded-full text-white '>{cart.length}</span> 
              }
               </div>
              
              </div>
            </div>
        </div>
    </div>
  )
}
