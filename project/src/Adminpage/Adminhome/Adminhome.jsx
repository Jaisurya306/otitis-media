import React from 'react'

import { Outlet } from 'react-router-dom'
import './adminhome.css'
import Sidebar from '../sidebar/Sidebar'
// import Dashboard from '../dashboard/Dashboard'
function Admin_home({setIslogin}) {
  return (
    <div>
        <div className='admin-layout'>
                 <div><Sidebar setIslogin={setIslogin}/></div>
                 <div> <Outlet/> </div>
                 
               </div>
    </div>
  )
}

export default Admin_home