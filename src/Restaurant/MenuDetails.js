import React, { useEffect, useState } from 'react'
import { data, useParams } from 'react-router-dom'
import Bookalable from './BookaTable';

const MenuDetails = () => {
    const { id }  = useParams();
    const [menuItem , setItem] = useState ({ });
    useEffect(()=> {
        fetch(`http://localhost:5000/menu/${id}`)
        .then ((res) => res.json())
        .then ((data) => setItem(data))
    })
  return (
    <div className='container p-5'>
      <div className='row'>
        <div className='col-lg-8'>

             <p>Must try in {menuItem.category}</p>
             <img src={menuItem.img}/>
             <h1>{menuItem.name}</h1>
             <p>{menuItem.description}</p>
            <button className='btn btn-primary'>Get it for ₹{menuItem.price}/- Only</button>
        </div>
        <div className='col-lg-4'>
            <Bookalable />
        </div>
      </div>
    </div>
  )
}

export default MenuDetails