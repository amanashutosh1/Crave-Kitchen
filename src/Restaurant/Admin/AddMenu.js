import axios from 'axios'
import React, { useState } from 'react'

const AddMenu = () => {
    const [item, setItem] = useState({name: '', description:'', category:'', price:'' })
    const changeData =(e)=> {
        setItem({...item,[e.target.name]:e.target.value })
    }
    const submitHandler = (e) => {
        e.preventDefault();
        console.log(item);
        axios.post(`http://localhost:5000/menu`, item)
        .then(() =>{ 
            alert('Item Added Successfully..')
            setItem ({ name: '', description: '', category: '', price: '' })
        })
        .catch((err) => console.log(err))
        
    }
     return (
    <div className='container p-5'>
        <div className='col-lg-6 shadow p-5 mx-auto'>
            <h2 className=' text-center mb-3'>Add New Item Menu ..!!</h2>
             <form onSubmit={submitHandler}>
                <input name='name' value={item.name} onChange={changeData} placeholder='Item Name' className='form-control mb-3' />
                 <input name='description' value={item.description} onChange={changeData}  placeholder='Item Description' className='form-control mb-3' />
                <input name='category'value={item.category} onChange={changeData}  placeholder='Item Category' className='form-control mb-3' />
                <input name='price'value={item.price}  onChange={changeData} placeholder='Item Price' className='form-control mb-3' />

                <input type='submit' className='form-control mb-3 text-bg-success'/>

             </form>

        </div>
    </div>
  )
}

export default AddMenu 
