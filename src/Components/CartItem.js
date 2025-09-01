import React from 'react';
import { useDispatch } from 'react-redux';
import { MdDelete } from "react-icons/md";
import { remove } from '../redux/CartSlice';
import { ToastContainer, toast } from 'react-toastify';
export const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const getFirstWords = (text, numWords ) => {
    const words = text.split(' ');
    return words.length > numWords ? words.slice(0, numWords).join(' ') : text;
  };

  const del = () => {
    dispatch(remove(item.id));
    toast.error("Item removed from cart")
  };

  return (
    <div className='w-full flex flex-row '>
     
      <div className='w-[80%] mt-10  mb-10 '>
    <div className='w-[95%] flex flex-col justify-between ml-44 mt-10 items-center'>
    <div className='flex flex-row w-full justify-between'>
    <div className='w-2/5'><img src={item.image} alt={item.title} width={157} height={150}  /></div>
     <div className='w-3/5'>
       <div className='w-full text-black'><p className='font-medium text-2xl'>{item.title}</p></div>
      <div className='w-full text-xl mt-2'><p className='font-thin'>{getFirstWords(item.description,15)}...</p></div>
      <div className='w-full flex justify-between items-center mt-4'>
        <div><p className='text-green-600 text-xl font-medium '>${item.price}</p></div>
      <div className='w-10 h-10 rounded-full hover:bg-red-200 transition duration-300 bg-red-300 flex justify-center items-center'><MdDelete onClick={del} className='cursor-pointer text-red-700 text-2xl hover:text-white  ' /></div>
      </div>
      </div>
    </div>
      <div className='w-full h-[2px] bg-black mt-4'></div>
    </div>
      </div>
      
      
    </div>
  );
};
