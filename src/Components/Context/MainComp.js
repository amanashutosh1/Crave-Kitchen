import React, { createContext, useState } from 'react'
import Comp1 from './Comp1'

export const userData = createContext()

const MainComp = () => {
  const [count, setCount] =  useState(0)
  return (
    <div className='container p-5'>
      <userData.Provider value={(count, setCount)}>
        <button onClick={()=> setCount(count +1)}>Add</button>
      <h2>Counter : {count}</h2>
        <p>MainComp</p>
        
        <Comp1/>
        </userData.Provider>
    </div>
  )
}

export default MainComp