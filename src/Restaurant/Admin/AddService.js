import axios from 'axios'
import React, { useState } from 'react'

const AddService = () => {
    const [service, setService] = useState({ name: '', description:'' })
    const changeData =(e)=> {
        setService({...service,[e.target.name]:e.target.value })
    }
    const submitHandler = (e) => {
        e.preventDefault();
        console.log(service);
        axios.post(`http://localhost:5000/services`, service)
        .then(() =>{ 
            alert('Service Added Successfully..')
            service ({ name: '', description: ''})
        })
        .catch((err) => console.log(err)) 
        
    }
     return (
    <div className='container p-5'>
        <div className='col-lg-6 shadow p-5 mx-auto'>
            <h2 className=' text-center mb-3 text-danger'><strong>! Add New Service !</strong></h2>
             <form onSubmit={submitHandler}>
                <input name='name' value={service.name} onChange={changeData} placeholder='Service Name' className='form-control mb-3' />
                 <input name='description' value={service.description} onChange={changeData}  placeholder='Service Description' className='form-control mb-3' />
                
                <input type='submit' className='form-control mb-3 text-bg-success'/>

             </form>
        </div>
    </div>
  )
}

export default AddService
