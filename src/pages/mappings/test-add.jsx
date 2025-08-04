import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableDataCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';

const TestAdd =  () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const  [unit, setUnit] = useState([])
    const [samples, setSamples] = useState([])
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    
useEffect( ()=>{
 if(!(permissions.indexOf("ADD_TEST") > -1)){
    navigate('/')
}
const loadingData = async e =>{
if(state === null ){

}
else{

    await app.get(`/test/${state}`).then(res=>{
         setInputs(res.data)
    }).catch(err=>{

    })
}
}
loadingData()
const units= async e =>{
    try{
     await app.get('/units/').then(res=>{
        setUnit(res.data)
     }).catch(err=>{
        showToastMessage('Error occured ...', 'error')
     })
    }
    catch(err){

    }
}
    units()
    const sample = async e =>{
        try{
        await app.get('/sample/units/').then(res=>{
            setSamples(res.data)
        }).catch(err=>{
            showToastMessage('Error occured ...', 'error')
        })
        }
        catch(err){
    
        }
    }
    sample()

}, [navigate])
const handleSubmit = async e =>{
    try{
        setLoading(true)
        inputs.is_available_for_nhis = document.getElementById('is_available_for_nhis').value
        inputs.is_available_for_phis = document.getElementById('is_available_for_phis').value
        inputs.type = document.getElementById('type').value
        inputs.sample_id = document.getElementById('sample_id').value
        

        if(state === null){
          
         await app.post('/test/', inputs).then(res=>{
            showToastMessage('Test created succesfully with status: ' + res.statusText, 'success')
            setLoading(false)
            history.back();
        }).catch(err=>{
            setLoading(false)
            showToastMessage('Unable to add ...', 'error')
        })}
        else{
            inputs.id = state
         await app.put('/test/update/', inputs).then(res=>{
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
return(

    <CCard>
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>Add New Test</b></CCardHeader>
        <CCardBody>
           
                <CRow>
                    <CCol xl={6}>                    
                    <CFormInput name='name' helperText="Name of the test" label="Test name" onChange={handleChange} value={inputs.name}   />
                   </CCol>
                   <CCol xl={6}>
                    <CFormInput name='code' readOnly defaultValue={0} helperText="The code for the test"label="Test Code" onChange={handleChange} value={inputs?.code}   />
                   </CCol>
                   </CRow>
                   <CRow>
                   <CCol xl={6}>
                    <CFormInput type='number' name='price' value={inputs.price} label="Price" onChange={handleChange}   />
                    </CCol>
                   <CCol xl={6}>
                    <CFormSelect value={inputs.sample_id} helperText="Please select your test sample ..." name='sample_id' id='sample_id' label="Test sample"   >
                       <option disabled>--select--</option>
                        {
                            samples.map((item)=>{
                                return(
                                      <option value={item.id}>
                                    {item.name}
                                  </option>
                                )
                            })
                        }
                   
                    </CFormSelect>
</CCol>
</CRow>
<CRow>
    <CCol xl={6}>
                
                    <CFormSelect
                    name='type'
                    id='type'
                     value={inputs.type}
                      label="Test category" 
                      helperText="select either primary or secondary" 
                    >
                         <option value={0} disabled>
                                    --select--
                                  </option>
                    <option value={'Primary'}>
                                    Primary
                                  </option>
                                  <option value={'Secondary'}>
                                    Secondary
                                  </option>
                        </CFormSelect>
                   </CCol>
                   <CCol xl={6}>
                    <CFormInput name='result_unit' helperText="eg mmol/L, g/dl" label="Unit" 
                    onChange={handleChange} 
                     value={inputs.result_unit} />
                    </CCol>
                    </CRow>
                    <CRow>
                        
                   <CCol xl={6}>
                    <CFormInput name='valid_range' value={inputs.valid_range} label="Valid Range" onChange={handleChange} helperText="set the range for whom the test is for"  />
</CCol>
                   <CCol xl={6}>
                    <CFormInput name='nhis_price' value={inputs.nhis_price} label="NHIS Price" onChange={handleChange} type='number' helperText='NHIS price ...'  />
                </CCol>
                </CRow>
                <CRow>
                    <CCol xl={6}>
                    <CFormInput name='phis_price' value={inputs.phis_price} label="PHIS Price" onChange={handleChange} type='number' helperText='Private health insurace scheme' />
                    </CCol>
                   <CCol xl={6}>
                    <CFormInput name='retainership_price' value={inputs.retainership_price}label="Retainership Price" helperText="retainership price" onChange={handleChange} type='number'  />
                    </CCol>
                    </CRow>
                    <CRow>
                        
                   <CCol xl={6}>
                    <CFormSelect id='is_available_for_phis' name='is_available_for_phis' value={inputs.is_available_for_phis} label="Is available for phis" helperText=" Is available for phis" >
                    <option disabled>--select--</option>
                          <option selected={inputs.is_available_for_phis==='1'? 'selected':''} value={1}>Yes</option>
                          <option selected={inputs.is_available_for_phis==='0'? 'selected':''} value={0}>No</option>
                        </CFormSelect>
</CCol>
                   <CCol xl={6}>
                    <CFormSelect id='is_available_for_nhis' name='is_available_for_nhis' value={inputs.is_available_for_nhis} helperText="Is available for Nhis?" label='Is transaction available for Nhis?'  >
                    <option disabled>--select--</option>
                          <option value={1}>Yes</option>
                          <option value={0}>No</option>
                        </CFormSelect>
                        </CCol>
                        </CRow>
                        <CRow>
                            
                   <CCol xl={6}>
                        <CFormInput name='result_form' value={inputs.result_form}label="Result_form" helperText="Result_form" onChange={handleChange} type='text'  />
                </CCol>
                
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
                         </LoadingButton>  {'  |'}         <Goback url='/test/mappings/' />
                       
                        
                        </Stack>
                    </CCol>
                </CRow>
            
        </CCardBody>
    </CCard>
    
)
}
export default TestAdd