import React from 'react'
import "../assets/Spinner.css";
export const Spinner = () => {
  return (
    <div className=' flex  justify-center h-[100vh] items-center '>
        Loading..<span className='loader' ></span>
    </div>
  )
}
