import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';

const Add =  () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state 
    const [title, setTitle] = useState('')
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id,
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    
useEffect( ()=>{
 if(!(permissions.indexOf("ADD_INVENTORY") > -1)){
    navigate('/')
}
const view = async e =>{
    if(state === null){
      setTitle('Add Store')
    }else{
      setTitle('Update Store')
        await app.get(`/inventory/${state}`).then(res=>{
            setInputs(res.data)
             }).catch(err=>{
            showToastMessage('Error occured ...', 'error')
        })
    }
} 

view()
}, [navigate])
const handleSubmit = async e =>{
    try{
        setLoading(true)
        if(state === null){

        await app.post('/inventory/', inputs).then(res=>{
            showToastMessage('Record created succesfully ...', 'success')
            setLoading(false)
        }).catch(err=>{
            setLoading(false)
            showToastMessage('Unable to add ...', 'error')
        })}
        else{
            inputs.id = state
         await app.put('/inventory/update/', inputs).then(res=>{
            setLoading(false)
          showToastMessage('Updatation is successful', 'success')
         }).catch(err=>{
            showToastMessage('Error occured ...' + err, 'error')
          setLoading(false)
         })
        }
    }
    catch(err){

    }
}
return(
    <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue'}}>{title}</CCardHeader>
        <CCardBody>
           
                <CRow>
                    <CCol xl={6}>
                    <CFormInput name='name' helperText="Name of the store" label="Store Name" onChange={handleChange} value={inputs.name}   />
                 </CCol>
                 <CCol xl={6}>
                    <CFormInput type='text' name='desc' value={inputs.desc} label="Description" onChange={handleChange}  helperText="Enter the name description ..."  />
              </CCol>
              </CRow>
              <CRow>
                <CCol xl= {6}>
                    <CFormInput name='accepted_drug_type' label="Drug Type e.g Cash Drug, NHIS Drug etc"  onChange={handleChange} value={inputs.accepted_drug_type}   />
                 </CCol>
                 <CCol xl={6}>
                    <CFormInput name='refill_level' helperText="Reorder level" label="Reorder Level" type='number' onChange={handleChange} value={inputs.refill_level}   />

               </CCol>
               </CRow>
               <CRow>
                    <CCol>
                        <br />
                    <Stack direction="" spacing={1}> <LoadingButton size="small"
                           endIcon={<SendIcon />}
                           loading={loading}
                           loadingPosition="end"
                           variant="contained"
                           onClick={handleSubmit}
                         >
                           <span>
                            {state ===null? 'Submit':'Update'}</span>
                         </LoadingButton>  {'  |'}         <Goback url='/inventory/' />
                       
                        
                        </Stack>
                    </CCol>
                </CRow>
           
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
)
}
export default Add