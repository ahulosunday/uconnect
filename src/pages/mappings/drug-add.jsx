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

const DrugAdd =  () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state 
    const [samples, setSamples] = useState([])
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    
useEffect( ()=>{
 if(!(permissions.indexOf("ADD_DRUG") > -1)){
    navigate('/')
}
const loadingData = async e =>{
    if(state === null ){
    
    }
    else{
    
        await app.get(`/drug/${state}`).then(res=>{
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
        inputs.is_available_for_nhis = document.getElementById('is_available_for_nhis').value
        inputs.type = document.getElementById('type').value
        if(state === null){

        await app.post('/drug/', inputs).then(res=>{
            showToastMessage('Drug created succesfully ...', 'success')
            setLoading(false)
            history.back();
        }).catch(err=>{
            setLoading(false)
            showToastMessage('Unable to add ...' + err, 'error')
        })}
        else{
            inputs.id = state
         await app.put('/drug/update/', inputs).then(res=>{
            setLoading(false)
          showToastMessage('Update is successful', 'success')
         }).catch(err=>{
            showToastMessage('Error occured ...' + err, 'error')
          setLoading(false)
         })
        }
    }
    catch(err){
  showToastMessage(err, 'error')
    }
}
return(
     <CCol>
    <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>Add New Drug List</b></CCardHeader>
        <CCardBody>
           
                <CRow>
                   <CCol xl={6}>
                    <CFormInput name='name'helperText="Name of the drug" label="Drug name" onChange={handleChange} value={inputs.name}   />
                    </CCol>
                    <CCol xl={6}>
                   <CFormInput type='text' readOnly name='code' defaultValue={0} value={inputs.code} label="Drug Code" onChange={handleChange}  helperText="write the code ..."  />
                    </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                       <CFormSelect helperText="Please select your drug type..." id='type' name='type' value={inputs.type} label="Drug type"   >
                     <option disabled>--select--</option>
                    <option key={'Consumable'} value={'Consumable'} >
                    Consumable
                                  </option>
                                  <option key={'Drug'} value={'Drug'}>
                    Drug
                                  </option>
                   
                    </CFormSelect>
                        </CCol>
                    <CCol xl={6}>
                       
                    <CFormSelect helperText="Please available for NHIS..." name='is_available_for_nhis' id='is_available_for_nhis' value={inputs.is_available_for_nhis} label="Is_available_for_nhis"  >
                    <option disabled>--select--</option>
<option value={1}>
YES
              </option>
              <option  value={0}>
NO
              </option>

</CFormSelect> 
                    </CCol>
               
                </CRow>
                <CRow>
                    <CCol>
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
                         </LoadingButton>  {'  |'}         <Goback url='/drug/mappings/' />
                       
                        
                        </Stack>
                    </CCol>
                </CRow>
            
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
)
}
export default DrugAdd