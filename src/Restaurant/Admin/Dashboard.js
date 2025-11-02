import { useContext } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { loginStatus } from '../../App'
import AdminLogin from './AdminLogin'


const Dashboard = () => {
  const  [login , setLogin] =useContext(loginStatus)
  if (login) {
  return (
    <section className='container-fluid'>
        <div className='row justify-content-center align-items-center g-2'>
            <aside className='col-lg-3'>
                <Link to={``}>
                  <button className='btn btn-primary'>Admin Dashboard</button>
               </Link>
               < Link to={`AddMenu`}>
                  <button>Add Menu</button>
               </Link>
               <Link to={`ViewMenu`}>
                   <button>View Menu</button>
               </Link>
               <Link to={`AddService`}>
                   <button>Add Service</button>
              </Link>
               <Link to={`ViewServices`}>
                   <button>View Services</button>
               </Link> 
               <Link to={`ViewBookings`}>
                   <button>View Bookings</button>
              </Link>

            </aside>
            <div className='col-lg-9'>
                <Outlet  />
            </div>
        </div> 
    </section>
  )
}
else {
    return <AdminLogin />
}

}

export default Dashboard