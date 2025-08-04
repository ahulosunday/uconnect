import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import React, {useContext, useEffect, useRef, useState} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LoadingButton from "@mui/lab/LoadingButton/LoadingButton";
import { Alert, Stack } from "@mui/material";
import SendIcon from '@mui/icons-material/Send';
import { AuthContext } from '../../../context/authContext';
import DefaultLogo from '../../../img/logo2.png'
import BackgroundLogo from '../../../img/med.png'
import PayOptions from '../payment/payOptions'
import validateForm from '../../../components/validateForm';
import app from '../../../helpers/axiosConfig';

const Logins = () => {
      const {currentUser, login } = useContext(AuthContext);
    const [loading, setLoading] = useState(false)
    const  navigate = useNavigate();
    const saveElement = useRef()
    var doc = document.getElementById('logins');
    //=========================
     const [ err, setError ] = useState(null)
    const msg = useLocation().state
    const [ inputs, setInputs ] = useState({
        username: "",
        password: "",
       
    })

    const handleForgot = async e =>{
      //handle forget password here
      navigate('/forgot')
    }

   useEffect(() => {
        if (currentUser){
            return navigate("/");
        }
      setError(msg)
    },[currentUser,msg, navigate]);
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        }
      
   const handleSummit = async e =>{
          
             e.preventDefault()
            if(validateForm('login') === 0){
             doc.innerHTML = 'please wait ...';
             doc.disabled = true
          
              try{
                saveElement.current.click();
                 login(inputs).then(async(rest)=>{
                  await app.delete('/cart/');
                  if(currentUser === null){
                  setError(<Alert severity="error">Invalid Username/Password</Alert>)
                   doc.innerHTML = 'Login';
                   doc.disabled = false
                  
                 }
                 })
                 
                
              }
          catch(ex){
            doc.innerHTML='Login'
             doc.disabled = false

           setError(<Alert severity="error">Invalid Username/Password</Alert>)
          }
          /*
           //setError(<Alert severity="success">Redirecting, please wait ...</Alert>)
          if(!currentUser){
            setError(<Alert severity="error">Invalid Username/Password</Alert>)
            } 
            */
            doc.innerHTML='Login'
             doc.disabled = false
            }
            
       
   }
  return (
    <div className=" min-vh-100 d-flex flex-row align-items-center" style={{backgroundImage: "url(" + BackgroundLogo + ")", backgroundSize: 'cover'}} >
      <CContainer>
        <CRow className="justify-content-center" >
          <CCol md={8} xs={12} xl={5} >
            <CCardGroup>
            
              <CCard className="p-6">
                 
                <CCardBody>
               
                  <CForm className="login">
                   
                    <p className="text-medium-emphasis" style={{textAlign:'center'}}>
                    <img style={{marginTop:0, borderRadius:'30px'}} height={50} src={DefaultLogo} alt='' />
                     <br />
                    <span style={{color:'teal', fontSize:'20px'}}>Hospital Management System v2.0</span> 
                   
                </p>
                <span style={{color:'red'}}>{err}</span>
                <br />
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput placeholder="Username" 
                           onKeyDown={(e) => { 
                            if (e.key === "Enter") { 
                              handleSummit(e)
                            } 
                        }} 
                      autoComplete="username" name='username' onChange={handleChange} />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        onChange={handleChange}
                        name='password'
                        onKeyDown={(e) => { 
                          if (e.key === "Enter") { 
                            handleSummit(e)
                          } 
                      }} 
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={12}>
                                   <Stack direction="row" spacing={1} > <LoadingButton size="small"
          onClick={(e) => handleSummit(e)
          }
          
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
          id="logins"
          ref={saveElement}
        >
          Login
        </LoadingButton>  
        </Stack>
       

       
                      </CCol>
                      <CCol xs={12}>
                      
                                
                        <CButton color="link" className="px-0" style={{textDecoration:'none'}} onClick={handleForgot}>
                          Forgot password?
                        </CButton>{'  '} <Link to={'/register'} style={{textDecoration:'none'}} >Click here for new User</Link>
                      </CCol>
                    </CRow>
                  </CForm>
                 
                   
                </CCardBody>
              </CCard>
            
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Logins
