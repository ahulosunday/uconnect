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

import React, {useContext, useEffect, useState} from "react";

import DefaultLogo from '../../../img/logo2.png'
import BackgroundLogo from '../../../img/med.png'

import ButtonBaseDemo from './image';


const Login = () => {
      
  return (
    <div className=" min-vh-100 d-flex flex-row align-items-center" style={{backgroundImage: "url(" + BackgroundLogo + ")", backgroundSize: 'cover'}}>
      <CContainer>
        <CRow className="justify-content-center" >
          <CCol md={8} xs={12} xl={6}>
            <CCardGroup>
            
              <CCard className="p-6" >
                 <p className="text-medium-emphasis" style={{textAlign:'center'}}><br />
                     <img style={{marginTop:0, borderRadius:'30px'}} height={50} src={DefaultLogo} alt='' />
                     <br />
                    <span style={{color:'teal', fontWeight:'bold', fontSize:'20px'}}> Hospital Management System v2.0</span> 
                   
                </p>
                <CCardBody style={{backgroundColor:'AppWorkspace'}}>        
                   <ButtonBaseDemo />
                   
                </CCardBody>
              </CCard>
            
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
