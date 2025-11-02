import React, {  useCallback, useMemo, useState } from 'react'

const MemoEx = () => {
    const [count , setCount] = useState(0);
    const [number , setNumber] = useState(5);
    const result = useMemo(() =>  {
      return  mul(number)
    }, [number])

    const  add =  useCallback (() => {
        setCount( count +1);

    }, [count]) 
  return (
    <div className='container p-5'>
        <h1>Counter : {count}</h1>
        <button onClick={add}>Add</button>
        <h1>Result : {result} </h1>
        <button onClick={()=> setNumber( number +1)}>Add</button>
    </div>
  )
}

const mul = (num) => {
    console.log(`Function Executed`);
    
    return num * num 

}
export default MemoEx