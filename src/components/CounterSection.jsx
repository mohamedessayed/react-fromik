import React, { useState } from 'react'

export default function CounterSection({price, counter,btnClickEvent}) {

    
    // const btnClicked = ()=> {
    //     let newCounter = counter +1
    //     setCounter(newCounter)
    // }

  return (
    <div className='text-center'>

        <h2>Counter Section</h2>
        <span>
            {price}
        </span>
        <br />
        <span>{counter}</span>
        <br/>
        <button className='bg-gray-400' onClick={()=>btnClickEvent()}>Update By 1</button>
      
    </div>
  )
}
