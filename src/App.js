import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import 'datatables.net-dt/js/dataTables.dataTables.min.js'
import Footer from './Restaurant/Footer';
import Header from './Restaurant/Header';
import Routing from './Restaurant/Routing';
import AddMenu from './Restaurant/Admin/AddMenu';
import Menu from './Restaurant/Menu'
import ViewMenu from './Restaurant/Admin/ViewMenu';
import AdminLogin from './Restaurant/Admin/AdminLogin';
import MainComp from './Components/Context/MainComp';
import { createContext, useState } from 'react';
import MenuDetails from './Restaurant/MenuDetails';
import MemoEx from './Components/Hooks/MemoEx';
import RefEx from './Components/Hooks/RefEx';
import ReactBootstrapExample from './Components/UI/ReactBootstrapExample';
import MaterialUIExample from './Components/UI/MaterialUIExample';
import  AntdLayout from './Components/UI/AntdLayout';
import MobileContainer from './redux/Mobiles/MobileContainer';
import { Provider } from 'react-redux';
import { store  } from './redux/store';


export const loginStatus = createContext()


function App() {
  const [login , setLogin] =useState(false)
  return (
    <section className="Container-fluid p-0">

          <loginStatus.Provider value={[login, setLogin]}>
         <Header />
        <Routing />
        <Footer />
        
    </loginStatus.Provider>     
 
  {/* <Provider store={store}>

     <MobileContainer/>
   </Provider> */}

 
   
</section>
    );

}
export default App;