import axios from 'axios';
import { Alert } from 'bootstrap';
import React, { useEffect, useState } from 'react'

const ViewBookings = () =>{
    const [data , setData] = useState ([]);
    useEffect(()=>{
      axios.get(`http://localhost:5000/enquiry`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err))  
    })

       const deleteBooking =(iid) => {
    axios.delete(`http://localhost:5000/enquiry/${iid}`)
    .then ((res) => Alert(' Deleted'))
    .catch((err) => console.log(err))

   }
  
  return (
    <section  className='container p-0  '>
     <h2 className='menu p-5 text-center text-success '> <strong> ! Bookings !</strong> </h2>

      <div className='container p-5'>
        <div className='row'>
            {
                data.map((booking, index) =>{
                    return(
                        <div className='col-md-6 col-lg-4 mb-3' key={index}>
                            <div className='card h-100'>
                                <div className='card-header'>
                                <h4>{booking.name}</h4>
                                </div>
                                <div className='card-body'>
                                    <p>{booking.email}</p>
                                   <p>{booking.mobile}</p>
                                   <p>{booking.datetime}</p>
                             <button onClick={() =>deleteBooking (booking.id)} className='btn btn-danger'><i class="bi bi-trash3"></i></button>

                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>
        </div>
    </section>
  )
}

export default ViewBookings