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

const InvestigationAdd =  () =>{
    const [msg, setMsg] = useState('');
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state 
    const [samples, setSamples] = useState([])
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, name:'',
       price:0, nhis_price:0, retainership_price:0, phis_price:0, type:'primary'
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    
useEffect( ()=>{
 if(!(permissions.indexOf("ADD_INVESTIGATION") > -1)){
    navigate('/')
}
const loadingData = async e =>{
if(state === null ){

}
else{

    await app.get(`/investigation/${state}`).then(res=>{
         setInputs(res.data)
    }).catch(err=>{

    })
}
}
loadingData()

    const sample = async e =>{
        try{
        await app.get('/imaging').then(res=>{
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
        if(state === null){
       inputs.is_available_for_nhis = (inputs.nhis_price === 0? 0: 1) 
        inputs.is_available_for_phis = (inputs.phis_price ===0? 0:1)
        await app.post('/investigation/', inputs).then(res=>{
            showToastMessage('Investigation created succesfully ...', 'success')
            setLoading(false)
            history.back();
        }).catch(err=>{
           
            setLoading(false)
            showToastMessage('Unable to add ...', 'error')
        })}
        else{
            inputs.id = state
            inputs.is_available_for_nhis = (inputs.nhis_price === 0? 0: 1) 
            inputs.is_available_for_phis = (inputs.phis_price ===0? 0:1)
         await app.put('/investigation/update/', inputs).then(res=>{
            setLoading(false)
          showToastMessage('Update is successful', 'success')
          history.back();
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
     <CCol xl={12}>
    <CCard>
    <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'sans-serif', fontSize:20}} ><b>Add New Investigation List</b></CCardHeader>
        <CCardBody>
           
                <CRow>
                    <CCol xl={6}>
                    <CFormInput name='name'helperText="Name of the Investigation" label="Investigation Name" onChange={handleChange} value={inputs.name}   />
                    </CCol>
                    <CCol xl={6}>
                        <CFormSelect value={inputs?.imaging_id} helperText="Please select your imaging..." name='imaging_id' label="Imaging" onChange={handleChange}   >
                        <option value={null}>--select--</option>
                        {
                            samples.map((item)=>{
                                return(
                                      <option key={item.id}  value={item.id}>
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
                       <CFormSelect name='type' value={inputs.type} label="Investigation Type" helperText="select either primary or secondary" onChange={handleChange} >
                    <option key={'Primary'} value={'Primary'}>
                                    Primary
                                  </option>
                                  <option key={'Secondary'} value={'Secondary'}>
                                    Secondary
                                  </option>
                        </CFormSelect>
                        </CCol>
                        <CCol xl={6}>
                        <CFormInput type='number' defaultValue={0} name='price' value={inputs.price} label="Cash Patient Price" onChange={handleChange}   />
                    
                        </CCol>
                    </CRow>
                    <CRow>
                   <CCol xl={6}>
                   <CFormInput name='nhis_price' defaultValue={0} value={inputs.nhis_price} label="NHIS Patient Price" onChange={handleChange} type='number' helperText='NHIS price ...'  />
                   </CCol>
                    <CCol xl={6}>
                    <CFormInput name='phis_price' value={inputs.phis_price} label="PHIS Patient Price" onChange={handleChange} type='number' defaultValue={0} helperText='Private health insurace scheme' />
                    </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                      <CFormInput name='retainership_price' value={inputs.retainership_price}label="Retainership Price" helperText="retainership price" onChange={handleChange} type='number'  />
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
                         </LoadingButton>  {'  |'}         <Goback url='/Investigation/mappings/' />
                       
                        
                        </Stack>
                        </CCol>
                                 
                                      
                   </CRow>
            
        </CCardBody>
        <CCardFooter></CCardFooter>
    </CCard>
    </CCol>
)
}
export default InvestigationAdd