import React from 'react'
import BookaTable from './BookaTable'

const Contact = () => {
  return (
    <div className='container p-5 mb-5'>
      <div className='row'>
        <div className='col-lg-6'>
          <div className='shadow p-5 h-100'>
          <BookaTable />

          </div>
        </div>
        <div className='col-lg-6' >
        <div className='shadow p-5 h-100'>
          <h1 className='text-center text-bg-light'> Address</h1>

          <p><i className="bi bi-telephone"> </i>+91 8317741834</p>
          <p><i className="bi bi-envelope-at"></i> cravekitchen@gmail.com</p>

          <p> <i className="bi bi-geo-alt"></i> Madhapur , Hydrebad</p>
          

          </div>
        </div>
      
      </div>
    </div>
  )
}

export default Contact