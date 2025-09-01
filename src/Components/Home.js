import React from 'react'
import { Card } from './Card';
import { useState,useEffect } from 'react';
import { Spinner } from './Spinner'; 
export const Home = () => {
    const[loading,setloading]=useState(false);
    const[getdata,setgetdata]= useState([]);
    async function fetchdata(){
        try{
            setloading(true);
            const data = await fetch('https://fakestoreapi.com/products');
           const output= await data.json();
        setgetdata(output);
        }
        catch (error){
     console.log("error aaya hai ji");
        }
        setloading(false);
     }
    
     useEffect(() => {
         fetchdata();
       }, []);
  return (
    <div className='w-[70%] mx-auto mt-6'>
        {
           loading ? (<Spinner/>) : 
           <div className='flex flex-wrap '>
          {getdata.map((item) => (
            <div className=' md:w-1/2 lg:w-1/4 p-4 mx-auto' key={item.id}>
              <Card item={item} />
            </div>
          ))}
        </div>
        }
    </div>
  )
}
