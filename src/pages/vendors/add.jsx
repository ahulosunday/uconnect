import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Pagination, Stack } from '@mui/material';
import { trackPromise } from 'react-promise-tracker';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import showToastMessage from '../../components/toast';
import SendIcon from '@mui/icons-material/Send';

import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CFormInput,
  CFormTextarea,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import LoadingButton from '@mui/lab/LoadingButton';
import Goback from '../../components/goback';


const VendorAdd = () =>{
  
    let [loading, setLoading] = useState(false);
  const [data, setData] = useState([])
   const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    
       const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,                   
           })
             
       const handleChange = e =>{
               setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
               
           }
         

useEffect(()=>{
    if(state === null){

    }else{
const loadItem = async e =>{
 try{
    
       await app.get(`/vendor/${state}`).then(res=>{
        setInputs(res.data)
         
        }).catch(err=>{
            
          showToastMessage('Error occured while loading data ...:'+ err, 'error')
        })
         }catch(err){
          
         showToastMessage('Error occured while loading data ...', 'error')
        }
        
    }
   loadItem() 
}
         //===============================
         if(!(permissions.indexOf("VIEW_USER") > -1) ){
          navigate('/')
         }

  }, [permissions, navigate, currentUser])
 
  const handleSubmit = async e =>{
   try{
    if(state === null){
    await app.post('/vendor/', inputs).then(res=>{
     showToastMessage('Record submition complete with status: '+ res.statusText, 'success')
    }).catch(err=>{

    })
}else{
    inputs.id = state
    await app.put('/vendor/update/', inputs).then(res=>{
        showToastMessage('Record submition complete with status: '+ res.statusText, 'success')
        
       }).catch(err=>{
   
       })
}
navigate('/vendor/')
   }catch(err){
    
   }
  }

    return (
   
   
        <CRow >
        <CCol xs={12} xl={12} >
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'aliceblue'}}>
            <strong style={{color:'black'}}>LISTS OF VENDORS</strong>
          </CCardHeader>
          <CCardBody>
            <CRow>
                <CCol xl={6}>
                    <label>Name</label>
                    <CFormInput type='text' name='name' value={inputs.name} onChange={handleChange} />
                </CCol>
                <CCol xl={6}>
                <label>Phone</label>
                <CFormInput type='number' name='phone' value={inputs.phone} onChange={handleChange} />
                </CCol>
            </CRow>
            <CRow>
                <CCol xl={6}>
                <label>Email</label>
                <CFormInput type='email' name='email' value={inputs.email} onChange={handleChange} />
                </CCol>
                <CCol xl={6}>
                <label>Address</label>
                <CFormTextarea  name='address' value={inputs.address} onChange={handleChange} />
                </CCol>
            </CRow>
            <CRow>
                <CCol>
                <Stack direction="row" spacing={1}> 
                    <LoadingButton size="small"
          onClick={(e) => handleSubmit(e)
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="start"
          variant="contained"
        >
          <span>Submit</span>
        </LoadingButton> <Goback url='/vendor/' />
        </Stack> 
                </CCol>
            </CRow>
         
       </CCardBody>
       <CCardFooter></CCardFooter>
       </CCard>
       </CCol>
       </CRow>
       )
}

export default VendorAdd