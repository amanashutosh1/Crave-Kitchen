import axios from 'axios';
import { Alert } from 'bootstrap/dist/js/bootstrap.bundle.min';
import React, { useEffect, useState } from 'react'

function ViewServices() {
    const [service, setMenu] = useState ([]);
    const [oneService , setOneService] = useState({ name: '', description: ''})
    useEffect(() => {
        axios.get(`http://localhost:5000/services`)
        .then(respone => setMenu(respone.data))
        .catch(error => console.error (error));
    })
   const deleteService =(iid) => {
    axios.delete(`http://localhost:5000/services/${iid}`)
    .then((res) => Alert('Service Deleted'))
    .catch((err) => console.log(err))

   }
   const getOneService = (iid) =>{
    axios.get(`http://localhost:5000/services/${iid}`)
    .then((res) => setOneService(res.data))
   }
   const changeData = (e) =>{
    setOneService({...oneService, [e.target.name]: e.target.value })
   }
  const submitHandler = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/services/${oneService.id}`, oneService)
    .then((res) => alert('Service Updated'))
  }

  
  return (
    <div className='container p-5'>
        <h2  className='text-center text-danger'>Our Services </h2>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    service.map((Service, index) => {
                        return(
                            <tr key={index}>
                                <td>{Service.name}</td>
                                <td>{Service.description}</td>
                                
                                <td>
                                    <button onClick={() =>getOneService(Service.id)} data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary me-3'><i class="bi bi-pencil"></i></button>
                                    <button onClick={() =>deleteService (Service.id)} className='btn btn-danger'><i class="bi bi-trash3"></i></button>
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
        <div className='modal fade' id='update'>
            <div className='modal-dialog'>
                <div className='modal-content'>
                    <div className='modal-header'>
                        <h5>Update Service </h5>
                    </div>
                    <div className='modal-body'>

                 <form onSubmit={submitHandler}>
                <input name='name' value={oneService.name} onChange={changeData} placeholder='Service Name' className='form-control mb-3' />
                 <input name='description' value={oneService.description} onChange={changeData}  placeholder='Service Description' className='form-control mb-3' />
                <input type='submit' data-bs-dismiss='modal' className='form-control mb-3 text-bg-success'/>

             </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ViewServices 