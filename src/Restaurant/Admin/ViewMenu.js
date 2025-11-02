import axios from 'axios';
import { Alert } from 'bootstrap/dist/js/bootstrap.bundle.min';
import DataTable from 'datatables.net-dt';
import React, { useEffect, useState } from 'react'

function ViewMenu() {
    const [menu, setMenu] = useState ([]);
    const [oneItem , setOneItem] = useState({ name: '', description: '', category: '', price: ''})
    useEffect(() => {
        axios.get(`http://localhost:5000/menu`)
        .then(respone => setMenu(respone.data))
        .catch(error => console.error (error));
        setTimeout (() => {
        let table = new DataTable('#myTable');

        } ,5000)

         
    })
   const deleteItem =(iid) => {
    axios.delete(`http://localhost:5000/menu/${iid}`)
    .then((res) => Alert('Item Deleted'))
    .catch((err) => console.log(err))

   }
   const getOneItem = (iid) =>{
    axios.get(`http://localhost:5000/menu/${iid}`)
    .then((res) => setOneItem(res.data))
   }
   const changeData = (e) =>{
    setOneItem({...oneItem, [e.target.name]: e.target.value })
   }
  const submitHandler = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/menu${oneItem.id}`, oneItem)
    .then((res) => alert('Item Updated'))
  }
  return (
    <div className='container p-5'>
        <h2>Menu : {menu.length}</h2>
        <table id='myTable' className='table table-bordered'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    menu.map((item, index) => {
                        return(
                            <tr key={index}>
                                <td>{item.name}</td>
                                <td>{item.description}</td>
                                <td>{item.category}</td>
                                <td>₹{item.price}</td>
                                <td>
                                    <button onClick={() =>getOneItem(item.id)} data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary me-3'><i class="bi bi-pencil"></i></button>
                                    <button onClick={() =>deleteItem (item.id)} className='btn btn-danger'><i class="bi bi-trash3"></i></button>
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
                        <h5>Update Menu Item </h5>
                    </div>
                    <div className='modal-body'>

                 <form onSubmit={submitHandler}>
                <input name='name' value={oneItem.name} onChange={changeData} placeholder='Item Name' className='form-control mb-3' />
                 <input name='description' value={oneItem.description} onChange={changeData}  placeholder='Item Description' className='form-control mb-3' />
                <input name='category'value={oneItem.category} onChange={changeData}  placeholder='Item Category' className='form-control mb-3' />
                <input name='price'value={oneItem.price}  onChange={changeData} placeholder='Item Price' className='form-control mb-3' />
                <input type='submit' data-bs-dismiss='modal' className='form-control mb-3 text-bg-success'/>

             </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ViewMenu