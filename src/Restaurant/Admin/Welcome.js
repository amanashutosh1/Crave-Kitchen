import React from 'react'
import useCallApi from './CallApi';
import ViewBookings from './ViewBookings';

const Welcome = () => {
  const services = useCallApi(`http://localhost:5000/services`);
  const enquiries = useCallApi (`http://localhost:5000/enquiry`);
  const menu = useCallApi (`http://localhost:5000/menu`)
  return (
    <div className='h-100 text-center p-5'>
        <h1>Welcome to Admin Dashboard</h1>
        <div className='row'>
          <div className='col-lg-4'>
            <div className='card'>
              <div className='card-body'>
                <h1 className='card-tittle'>{menu.length}+</h1>
                <p>Menu Items</p>
              </div>
            </div>
          </div>
            <div className='col-lg-4'>
            <div className='card'>
              <div className='card-body'>
                <h1 className='card-tittle'>{services.length}+</h1>
                <p>Services</p>
              </div>
            </div>
          </div>
            <div className='col-lg-4'>
            <div className='card'>
              <div className='card-body'>
                <h1 className='card-tittle'>{enquiries.length}+</h1>
                <p>Bookings</p>
              </div>
            </div>
          </div>
          
        </div>
    </div>
  )
}

export default Welcome