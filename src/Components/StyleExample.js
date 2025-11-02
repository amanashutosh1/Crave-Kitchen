import React from 'react'
import'./style.css'

const StyleExample = () => {
    const myStyles = {
        backgroundColor: 'green',
        color: 'white',
        padding: '20px',
    }
  return (
    <div>
        <h1 style={{ backgroundColor: 'red' , color: 'white', padding: '20px'}}>StyleExample</h1>
        <h1 style={myStyles}>Internal Example</h1>
        <h1 className='primary'>Extenal Example</h1>
    </div>
  )
}

export default StyleExample