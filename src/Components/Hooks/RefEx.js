import React, { useEffect, useRef } from 'react'

const RefEx = () => {
    const qtyRef = useRef();
    const increment = ()=> {
        qtyRef.current.value++;
        qtyRef.current.focus()
    }
    useEffect (() => {
    console.log(qtyRef.current.value);
    alert('rendering')
    })
  return (
    <div className='container p-5'>
        <input placeholder='No of Items' ref={qtyRef} />
        <button onClick={increment}>+</button>
    </div>
  )
}

export default RefEx