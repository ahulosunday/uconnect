
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import app from '../../helpers/axiosConfig'
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import showToastMessage from "../../components/toast";
import {Alert, Stack } from "@mui/material";
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from "../../components/validateForm";
import DefaultLogo from '../../img/logo2.png'


const CoyInfo = () =>{
    const {currentUser, permissions } = useContext(AuthContext);
    const [loading, setLoading] = useState(false)
    const [err, setError ] = useState('')
    const [data, setData] = useState({
        name: '',
        address: '',
        phone:'',
        email:'',
        web: '',
        smsapi: '',
        smsusername: '',
        smspassword: '',
        logo: '',
        last_update_date: '',
        short_name: '',
        watermark: '',
        token: '',
        senderid: '',
        emailpass:'',
        emailhost: '',
        emaildefault: '',
        port: '',
        email_img: '',
        http: '',
        img_path: '',
        banner: '',
        emailname:'',
        descr: '',
        ssl:'',
        wallet_ccount_id:''
    })
 useEffect(()=>{
const loadInfo = async () =>{
    try{
        await app.get('/info').then(res=>{
            setData(res.data)
           
          }).catch(err=>{
          
          })

    }
   
    catch(err){

    }
}
loadInfo();
 }, [])

    return(
        <CRow >
        <CCol xs={12} style={{fontSize:'12px'}}>
                <CCard className="mb-12" >
                 <CCardHeader style={{backgroundColor:'skyblue'}}>
                    <strong style={{color:'white'}}>COMPANY INFORMATION</strong>
                  </CCardHeader>
                  <CCardBody>
                    
                    <DocsExample add="Company Information"> 
                 <form className="coyInfo">
                 <CRow>
                    <CCol xs={12}>
                        <img width={150} height={150} src={DefaultLogo}/>
                    </CCol>
                    
                </CRow>
                 <CRow>
                    <CCol xs={12}>
                        Logo
                    <CFormInput type="file" name="file" />
                    </CCol>
                    <CCol xs={12}>
                        SMS Api
                        <CFormInput name="smsapi" value={data.smsapi}/>
                        </CCol>
                </CRow>
                 <CRow>
                 <CCol xs={12}>
                 Name
               <CFormInput type="text" name="name" placeholder="Name" value={data.name} />
                 </CCol>
                 <CCol xs={12}>
                 Shortname
                <CFormInput type="text" name="shortname" value={data.short_name} />
                 </CCol>
                 </CRow>
                <CRow>
                <CCol xs={12}>
                Phone
                <CFormInput type="text" name="phone" value={data.phone} />
                </CCol>
                <CCol xs={12}>
                Email
                <CFormInput type="text" name="email" value={data.email} />
                </CCol>
                </CRow>
                <CRow>
                    <CCol xs={12}>
                        Address
                    <CFormTextarea name="address" value={data.address}></CFormTextarea>
                    </CCol>
                    <CCol xs={12}>
                        Web Url
                        <CFormInput name="url" value={data.url} />
                        </CCol>
                </CRow>
              <CRow>
                
              <CCol xs={12}>
              <br />
                 
                <Goback url='/' />
                
              </CCol>
              </CRow>      
                   <CRow><CCol>{err}</CCol></CRow>
                 </form>
         </DocsExample>
         </CCardBody>
         </CCard>
         </CCol>
         </CRow>
    )
}
export default CoyInfo;