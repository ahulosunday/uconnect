import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableDataCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';

const ServiceAdd =  () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    
useEffect( ()=>{
 if(!(permissions.indexOf("ADD_SERVICE") > -1)){
    navigate('/')
}
const loadingData = async e =>{
if(state === null ){

}
else{

    await app.get(`/service/${state}`).then(res=>{
         setInputs(res.data)
    }).catch(err=>{

    })
}
}
loadingData()

}, [navigate])
const handleSubmit = async e =>{
    try{
        setLoading(true)
        inputs.type = document.getElementById('type').value
        if(state === null){
        await app.post('/service/', inputs).then(res=>{
            showToastMessage('Service created succesfully ...', 'success')
            setLoading(false)
            history.back();
        }).catch(err=>{
            setLoading(false)
            showToastMessage('Unable to add ...', 'error')
        })}
        else{
            inputs.id = state
         await app.put('/service/update/', inputs).then(res=>{
            setLoading(false)
          showToastMessage('Update is successful', 'success')
         }).catch(err=>{
            showToastMessage('Error occured ...', 'error')
          setLoading(false)
         })
        }
    }
    catch(err){

    }
}
return( <CCol>
    <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>Add New Service</b></CCardHeader>
        <CCardBody>
                <CRow>
                    <CCol xl={6}>
                      <CFormInput name='name' helperText="Name of the services" label="Services Name" onChange={handleChange} value={inputs.name}   />
                    </CCol>
                    <CCol xl={6}>
                    <CFormInput name='code' readOnly defaultValue={0}  helperText="The code for the services" label="Services Code" onChange={handleChange} value={inputs.code}   />
                    </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                    <CFormInput type='number' name='price' defaultValue={0} value={inputs.price} label="Price" onChange={handleChange}  helperText='Add the price ...'  />
                    </CCol>
                    <CCol xl={6}>
                    <CFormSelect name='type' id='type' value={inputs.type} label="Type (either primary or secondary)" helperText="select either primary or secondary" >
                      <option disabled>Select</option>
                    <option key={'primary'} value={'Primary'}> 
                                    Primary
                                  </option>
                                  <option key={'Secondary'} value={'Secondary'}>
                                    Secondary
                                  </option>
                        </CFormSelect>
                    </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                        <br></br>
                    <Stack direction="" spacing={1}> <LoadingButton size="small"
                           endIcon={<SendIcon />}
                           loading={loading}
                           loadingPosition="end"
                           variant="contained"
                           onClick={handleSubmit}
                         >
                           <span>
                            {state ===null? 'Submit':'Update'}</span>
                         </LoadingButton>  {'  |'}         <Goback url='/service/mappings/' />
                       
                        
                        </Stack>
                    </CCol>
                </CRow>
            
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
)
}
export default ServiceAdd