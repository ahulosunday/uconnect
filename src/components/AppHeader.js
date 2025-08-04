import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  CContainer,
  CHeader,
  CHeaderBrand,
  CHeaderDivider,
  CHeaderNav,
  CHeaderToggler,
  CNavLink,
  CNavItem,
  CBadge,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CAvatar
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilAlarm, cilBell, cilEnvelopeClosed, cilEnvelopeOpen, cilList, cilMenu } from '@coreui/icons'
import DefaultLogo from '../img/logo2.png'
import { AppBreadcrumb } from './index'
import { AppHeaderDropdown } from './header/index'
import { AuthContext } from '../context/authContext'
import app from '../helpers/axiosConfig'
import formatDate from './formatDate'
import Check from '@mui/icons-material/Check'
import showToastMessage from './toast'
import { Box, Tab, Tabs } from '@mui/material'
import PropTypes from 'prop-types';
import Typography from '@mui/material/Typography';
import DeleteIcon from './deleteIcon'
import baseURLStatic from '../helpers/imageUrl'

const AppHeader = () => {
  const dispatch = useDispatch()
  const sidebarShow = useSelector((state) => state.sidebarShow)
 const [values, setValues] = useState(0)
 const {currentUser } = React.useContext(AuthContext);
 const [timers, setTimers] = useState()


let counter = 120;
 /*setInterval(()=>{
  if (counter === 0) {
    setTimers(Math.floor(Math.random() * 10))
    counter = 120;
  }
  else {
    counter--;
  }
 }, 1000)
 */

 useEffect(()=>{
  const loadMessage = async e =>{
    try{
    await app.get(`/notificats/1/${currentUser?.id}/`).then(res=>{
      setValues(res.data.length)
  
    })
    }
    catch(err){
  
    }
  }
  loadMessage()
 
 }, [timers, currentUser?.id])

 function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

 const ScrollingLongContent = () => {
  const [visible, setVisible] = useState(false)
  const [data, setData] = useState([])
  const [datas, setDatas] = useState([])
  const [from, setfrom] = useState([])
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  
  useEffect(()=>{

    const loadMessages = async e =>{
      try{
      await app.get(`/notificats/1/${currentUser?.id}/`).then(res=>{
        setData(res.data)
      })
      }
      catch(err){
  
      }
    }
    const loadMessagesRead = async e =>{
      try{
      await app.get(`/notificat/1/${currentUser?.id}/`).then(res=>{
        setDatas(res.data)
      })
      }
      catch(err){
  
      }
    }
    loadMessagesRead()
    loadMessages()
    const sentMessages = async e =>{
      try{
      await app.get(`/notificats/1/all/1/${currentUser?.id}/1/2`).then(res=>{
        setfrom(res.data) 
      })
      }
      catch(err){
  
      }
    }
    sentMessages()
  }, [])

  const handleRead = async e =>{
    try{
  await app.put(`/notificats/updateMessage/`, {id: e, date: formatDate(new Date()) }).then(res=>{
  showToastMessage('Done', 'success')
  }).catch(err=>{
    showToastMessage('Error' + err, 'error')
  }) 
}
catch(err){

}
 }

  const handleDelete = async e =>{
    try{
 await app.delete(`/notificats/1/${e}/delete/1`).then(res=>{
  showToastMessage('Email deleted successfully ...' + res.statusText , 'info')
  }).catch(err=>{
    showToastMessage('Error' + err, 'error')
  }) 
    }
    catch(err){

    }
  }
  return (
    <>
      <CIcon icon={cilEnvelopeClosed} size="lg" onClick={() => setVisible(!visible)} style={{cursor:'pointer'}} />
              <CBadge color="danger">{values}</CBadge>
      <CModal scrollable visible={visible} onClose={() => setVisible(false)}>
        <CModalHeader>
          <CModalTitle>Message Dialog</CModalTitle>
        </CModalHeader>
        <CModalBody>
        <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="Messaging module">
          <Tab label="Inbox" {...a11yProps(0)} />
          <Tab label="Read" {...a11yProps(1)} />
          <Tab label="Sent" {...a11yProps(2)} />
        
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        
            {
            data.length === 0? '': data.map((item)=>{
              return(
                <>
                <p>From: {item.sendfrom.email} </p>
               <p>To: {item.sendto.email}   </p>
               <p style={{textAlign:'right'}}>{formatDate(new Date(item.type))}</p>
              
                <p>{item.content}</p>
                
                <p style={{textAlign:'right'}}><span onClick={()=>handleRead(item.id)} style={{cursor:'pointer'}}><Check  style={{cursor:'pointer'}} />Mark as read</span></p>
                <hr />
              </>
              )
            })
          }
      
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        
      {
            datas.length === 0? '': datas.map((item)=>{
              return(
                <>
               <p>From: {item.sendfrom.email} </p>
               <p>To: {item.sendto.email}   </p>
               <p style={{textAlign:'right'}}>{formatDate(new Date(item.type))}</p>
              
                <p>{item.content}</p>
                
                
                <hr />
              </>
              )
            })
          }
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
        
        {
              from.length === 0? '': from.map((item)=>{
                return(
                  <>
                 <p>From: {item.sendfrom.email} </p>
                 <p>To: {item.sendto.email}   </p>
                 <p style={{textAlign:'right'}}>{formatDate(new Date(item.type))}</p>
                
                  <p>{item.content}</p>
                  
                  <p style={{textAlign:'right'}}><span onClick={()=>handleDelete(item.id)} style={{cursor:'pointer'}}><DeleteIcon title='Delete'  style={{cursor:'pointer'}} /></span></p>
                  <hr />
                </>
                )
              })
            }
          </CustomTabPanel>
      </Box>
        </CModalBody>
        <CModalFooter>
          <p>Powered by aisnet technologies</p>
        </CModalFooter>
      </CModal>
    </>
  )
}
  return (
    <CHeader position="sticky" className="mb-4"  >
      <CContainer fluid style={{backgroundColor:'powderblue'}}>
        <CHeaderToggler
          className="ps-1"
          onClick={() => dispatch({ type: 'set', sidebarShow: !sidebarShow })}
        >
          <CIcon icon={cilMenu} size="lg" />
        </CHeaderToggler>
        <CHeaderBrand className="mx-auto d-md-none" to="/">
        {/*  <CIcon  height={48} alt="Logo" icon={DefaultLogo} />*/}
          <img className="sidebar-brand-full" src={DefaultLogo} height={48} style={{borderRadius:50}} />
        </CHeaderBrand>
        <CHeaderNav className="d-none d-md-flex me-auto" >
          <CNavItem >
            <CNavLink to="/dashboard" component={NavLink}>
            <img className="sidebar-brand-full" src={DefaultLogo} height={48} style={{borderRadius:50, justifyContent:'space-between'}} /> {'   '}
                          <b style={{fontSize:'20px'}}> Hospital Management System</b> 
            </CNavLink>
          </CNavItem>
        </CHeaderNav>
        <CHeaderNav>
          <CNavItem>
            <CNavLink href="#">
              <CIcon icon={cilAlarm} size="lg" />
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink>
            <ScrollingLongContent />
            </CNavLink>
          </CNavItem>
        </CHeaderNav>
        <CHeaderNav className="ms-3">
          <AppHeaderDropdown />
        </CHeaderNav>
      </CContainer>
      <CHeaderDivider />
      <CContainer fluid>
        <AppBreadcrumb />
      </CContainer>
    </CHeader>
  )
}

export default AppHeader
