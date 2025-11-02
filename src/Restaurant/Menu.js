import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Menu = () => {
  const [data, setdata] = useState([]);
  useEffect(()=>{
    axios.get(`http://localhost:5000/menu`)
    .then((res) =>setdata(res.data))
    .catch((err) =>console.log(err))
 
  })
      
  return (
    <section  className='container-fluid p-0'>
     <h2 className='menu p-5 text-center'>Delicious Meals. Crafted with Passion!!</h2>

      <div className='container p-5'>
        <div className='row'>
            {
                data.map((item, index) =>{
                    return(
                        <div className='col-md-6 col-lg-4 mb-3' key={index}>
                            <div className='card h-100'>
                                <div className='card-header'>
                                    {item.category}
                                </div>
                                <div className='card-body'>
                                    <h4>{item.name}</h4>
                                    <Link to={`/menuDetails/${item.id}`}>
                                    <button className='btn btn-success'>Know More</button>
                                    </Link>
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

export default Menu