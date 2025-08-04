import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Stack } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';

const AddInsurance = () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [ inputs, setInputs ] = useState({
       name: "",
       staff_id: currentUser?.id,
       description:''
    })
      
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        
    }
    const handleSubmit = async e =>{
        try{
          e.preventDefault()
          if(validateForm('validateForm') === 0){
          setLoading(true)
          if(state === null){
       await app.post('/insurance', inputs)
       .then(res=>{
        setLoading(false)
        if(res.status=== 200) showToastMessage('One record added successfully.', 'success')
         navigate('/insurance')
       })
       .catch(err=>{
        setLoading(false)
        showToastMessage('Can not perform the operation.Reason: All fields are required' + err, 'error')
       })
      }
      else{
        await app.put('/insurance/edit/', inputs)
       .then(res=>{
        setLoading(false)
        if(res.status=== 200) showToastMessage('One record edited successfully.', 'success')
         navigate('/insurance')
       })
       .catch(err=>{
        setLoading(false)
        showToastMessage('Can not perform the operation.Reason: All fields are required' + err, 'error')
       })
      }
          }
        }
        catch(errs){
          setLoading(false)
        showToastMessage('Operation failed with error: ', 'error')
        }
    }
useEffect( ()=>{
if(!(permissions.indexOf("ADD_INSURANCE") > -1)){

    navigate('/')
}
if(state === null){

}
else{
  const loadme = async()=>{
  await app.get(`/insurance/${state}`)
  .then(res=>{
    setInputs(res.data)
    })
  .catch(err=>{
   
  })
}
loadme()
}

}, [permissions, state])
 
    
    return (

           <CRow  >
         <CCol xs={12} style={{fontSize:'12px'}}>
        <CCard className="mb-12" >
         <CCardHeader style={{backgroundColor:'skyblue'}}>
            <strong style={{color:'white'}}>Add Insurance</strong>
          </CCardHeader>
          <CCardBody className='validateForm'>
            <DocsExample add="Insurance"> 
            <CRow>
         
            <CCol xs={12} xl={6}>
            Insurance Name
       <CFormInput type="text" name="name" value={inputs.name} onChange={handleChange}  />
            </CCol>
            </CRow>
            <CRow>
            <CCol xs={12}>
         Insurance Desciption
         <CFormInput name="description"  type='text' value={inputs.description} onChange={handleChange} />
        
         </CCol>
            </CRow>
            <CRow>
       <CCol xs={12}  xl={6}>
       <br />
       { permissions.indexOf("ADD_INSURANCE") > -1? 
         <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={(e) => handleSubmit(e)
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Submit</span>
        </LoadingButton>
        <Goback url='/insurance' />
       </Stack> :   <Goback url='/insurance' /> 
       }
       
       </CCol>
       </CRow>
             </DocsExample>
      
  </CCardBody>
  </CCard>
  </CCol></CRow>
    )
}

export default AddInsurance