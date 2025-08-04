import React, { useContext } from 'react'
import {
  CAvatar,
  CBadge,
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import {
  cilBell,
  cilCreditCard,
  cilCommentSquare,
  cilEnvelopeOpen,
  cilFile,
  cilLockLocked,
  cilSettings,
  cilTask,
  cilUser,
  cilPen,
  cilEducation,
  cilImage,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'

import { AuthContext } from '../../context/authContext'
import { useNavigate } from 'react-router-dom'
import baseURLStatic from '../../helpers/imageUrl'
import { Button } from '@mui/material'
import useIdle from '../../hooks/useIdleTimer'
const AppHeaderDropdown = () => {

    const {logout, currentUser } = useContext(AuthContext);
 
const navigate = useNavigate()
      
     const log = async e =>{
      navigate('/')
      logout()
     }
     //Authormatic logout ====
     const {isIdle} = useIdle({onIdle: log, idleTime: 1})
      const handleLogout = async e =>{
       // e.preventDefault()
        try{
         
           if ( logout()){
            navigate("/login")
           }
           
        }
        catch(errs){
            return (errs)
        }
       }
       const handleChangePassword = async e=>{
        navigate('/change-passport')
       }
       const handleChangeProfile = async e =>{
        navigate('/change-profile')
       }
       const handleChangePassport = async e =>{
        navigate('/passport-change/auth/file/1')
       }
  return (
    <CDropdown variant="nav-item" title='LogOut'> 
      <CDropdownToggle placement="bottom-end" className="py-0" caret={false} title='Logout'>
        <CAvatar alt={currentUser?.email} src={`${baseURLStatic}${currentUser?.imgurl}`} size="md" />
        {currentUser?.email}
      </CDropdownToggle>
  <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-light fw-semibold py-2">
        User Settings
        
        </CDropdownHeader>
        <CDropdownItem >
        <CIcon icon={cilEducation} className="me-2" />
          <Button className='btn btn-link' onClick={handleChangeProfile}>Edit Profile</Button>
          </CDropdownItem >
          <CDropdownItem >
          <CIcon icon={cilImage} className="me-2" />
          <Button className='btn btn-link' onClick={handleChangePassport}>Edit Image</Button>
          </CDropdownItem >
          <CDropdownItem >
          <CIcon icon={cilPen} className="me-2" />
          <Button className='btn btn-link' onClick={handleChangePassword}>change password</Button>
          </CDropdownItem >
          <CDropdownItem >
          <CIcon icon={cilLockLocked} className="me-2" />
          <Button className='btn btn-link' onClick={handleLogout}>LogOut</Button>
        </CDropdownItem>
        
      </CDropdownMenu> 
    </CDropdown>
  )
}

export default AppHeaderDropdown
