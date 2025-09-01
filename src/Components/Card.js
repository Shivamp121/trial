import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { add, remove } from '../redux/CartSlice';
import { toast } from 'react-toastify';
export const Card = ({item,key}) => {
  const {cart}=useSelector((state)=>state);
  const dispatch = useDispatch();
  const addToCart = () =>{
    dispatch(add(item));
    toast.success("Item added in cart")
  }
  const removeFromCart = () =>{
    dispatch(remove(item.id));
    toast.error("Item removed from cart")
  }
  
  const getFirstWords = (text, numWords ) => {
    const words = text.split(' ');
    return words.length > numWords ? words.slice(0, numWords).join(' ') : text;
  };
  const firstFewWords = getFirstWords(item.title,3);
const texts = item.title;
  return (
    <div 
    className=
     ' bg-white shadow-lg rounded-lg mx-auto w-[250px] h-[370px] flex flex-col items-center hover:scale-110 ease-in transition duration-200  mt-6 '
     
     >

   <div>
     <p className='w-[200px] text-center text-base font-medium mt-1' >{firstFewWords}...</p> 
     </div>
  <div>
     <p className='w-60 text-xs text-center text-gray-500 mt-2' >{getFirstWords(item.description,4)}...</p>
     </div>
    <div className='h-[180px] flex items-center mt-5'>
      <img src={item.image} height={120} width={130} className='mt-4 text-center' />
      </div>
  <div className='flex flex-row mt-12 justify-between w-[85%]'>
  <div>
    <p className='text-green-600 font-semibold'>${item.price}</p>
    </div>
    <div>
    {
      cart.some((p)=>p.id==item.id) ?
       (<button onClick={removeFromCart} className='w-[120px] px-1 py-1 bg-white text-black rounded-3xl buttonborder outline-black  hover:bg-black hover:text-white transition duration-200 ease-in '
        >Remove Item</button>):
        (<button onClick={addToCart} className='w-[120px] px-1 py-1 bg-white text-black rounded-3xl buttonborder outline-black  hover:bg-black hover:text-white transition duration-200 ease-in '
          >Add to cart</button>)
    }
      </div>
  </div>

    </div>
  )
}
