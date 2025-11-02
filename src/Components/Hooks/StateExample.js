import React, { useState } from 'react'

const StateExample = () => {
    const [count, setCount] = useState(0)
  return (
    <div className='container p-5'>
        <h1>Counter : {count}</h1>
        <button onClick={()=> setCount(count +1)}>Add</button>
        <button onClick={()=> setCount(count -1)}>Sub</button>
    </div>
  )
}

export default StateExample