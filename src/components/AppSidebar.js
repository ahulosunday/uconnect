import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { CSidebar, CSidebarBrand, CSidebarNav, CSidebarToggler } from '@coreui/react'
import CIcon from '@coreui/icons-react'

import { AppSidebarNav } from './AppSidebarNav'

import { logoNegative } from '../assets/brand/logo-negative'
import { sygnet } from '../assets/brand/sygnet'
import DefaultLogo from '../img/logo2.png'

import SimpleBar from 'simplebar-react'
import 'simplebar/dist/simplebar.min.css'

// sidebar nav config
import navigations from '../route/_navs' //Account sidebar
import navigation from '../route/_nav' //Admin sidebar
import nurse from '../route/nurse'
import nhis from '../route/nhis'
import pharm from '../route/pharm'
import inventory from '../route/inventory'
import medicals from '../route/medicals'
import Doctors from '../route/doctors'


import { AuthContext } from '../context/authContext'

const AppSidebar = () => {
  const {currentUser } = React.useContext(AuthContext);
  const dispatch = useDispatch()
  const unfoldable = useSelector((state) => state.sidebarUnfoldable)
  const sidebarShow = useSelector((state) => state.sidebarShow)
  const roleId = currentUser?.roleid;

 
  return (
  
     // style={{backgroundColor:'red'}}
  
   
    <CSidebar
      position="fixed"
      unfoldable={unfoldable}
      visible={sidebarShow}
    
      onVisibleChange={(visible) => {
        dispatch({ type: 'set', sidebarShow: visible })
      }}
    >
      <CSidebarBrand className="d-none d-md-flex" to="/">
       
<img className="sidebar-brand-full" src={DefaultLogo} height={48} style={{borderRadius:50}} />
        <img className="sidebar-brand-narrow" src={DefaultLogo} height={48} style={{borderRadius:50}} />
      </CSidebarBrand>
      <CSidebarNav>
        <SimpleBar >
          <AppSidebarNav items={
          roleId ===1? (navigation): 
          roleId ===2?(''): 
          roleId === 3? (''):
          roleId === 4? (navigations): 
          roleId ===5? (nhis): 
          roleId ===6? (Doctors): 
          roleId ===7? (pharm): 
          roleId ===8? (nurse):
          roleId ===9? (''): 
          roleId ===10? (inventory):
          roleId === 11? (medicals):
          ''} />
        </SimpleBar>
      </CSidebarNav>
      <CSidebarToggler
        className="d-none d-lg-flex"
        onClick={() => dispatch({ type: 'set', sidebarUnfoldable: !unfoldable })}
      />
    </CSidebar>
   )
  
}
 

export default React.memo(AppSidebar)
