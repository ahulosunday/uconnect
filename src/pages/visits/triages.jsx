import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Chip, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableDataCell } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

const triage = () =>{
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [bmi, setBmi] = React.useState(0) 
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

    const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
    let { id } = useParams();
         
    useEffect( ()=>{
       if(!(permissions.indexOf("ADD_TRIAGE") > -1)){
    navigate('/')
       }
    
       if(state === null || state.status ==='Ended'){
        showToastMessage('Create a new visit, this visit has already ended', 'error')
        history.back();
       }
    
    }, [permissions])
 const handleSubmit = async e =>{
  try{
    setLoading(true)
    inputs.patient_id = state['id']
    inputs.visit_id = id
    inputs.comment = document.getElementById('comment').value
    inputs.bmi = document.getElementById('bmi').value
    if(inputs.mode_of_arrival === '--select--' || inputs.mode_of_arrival ===null){
      showToastMessage('select mode of visit field', 'error')
      setLoading(false)
      return false
    }
    if(inputs.dtime === null || inputs.time === null){
      showToastMessage('select date of arrival field', 'error')
      setLoading(false)
      return false
    }
    inputs.arrival_time = inputs.dtime + ' ' + inputs.time
    await app.post('/triages/add/', inputs).then(async res=>{
    await app.put('/visits/visit/has/vitals', {id}).then(ress=>{
      setLoading(false)
        navigate('/triage/view/patient/1', {state: state})
        showToastMessage('Save successfully', 'success')
      }).catch(errr=>{
        setLoading(false)
      })
     
    })

  }catch(err){
 setLoading(false)
  }

 }
 const goback =() =>{
  history.back();
 }

        return (
      <CCard>
        <CCardBody>
            <ImageUl id={state['id']}/>
              <CCardBody className='validateForm' style={{fontFamily:'cursive'}}>
               <Chip label='Back' onClick={goback} ></Chip>
                <DocsExample add='Vital Signs'> 
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Arrival Time</label>
                </CCol>
                <CCol xl={3}>
    <CFormInput type='date' value={inputs.dtime} name="dtime" onChange={handleChange} />
   
                </CCol>
                <CCol xl={3}>
                  <CFormInput type='time' step={2} format={'HH:mm:ss'} value={inputs.time} name="time" onChange={handleChange} />
                
                </CCol>
                <CCol xs={12} xl={3}>
              
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Mode of Arrival</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormSelect  name="mode_of_arrival" value={inputs.mode_of_arrival}  onChange={handleChange} >
      <option>--select--</option>
      <option>Walking</option>
      <option>Stretcher</option>
      <option>Wheelchair</option>
      <option>Carried</option>
      </CFormSelect>
                </CCol>
                <CCol xs={12} xl={3}>
              
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Weight</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='number' name="weight" value={inputs.weight} onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              (KG)
                </CCol>
                </CRow>
                 <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Height</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='number' name="height" value={inputs.height} onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              (m)
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>BMI</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' id="bmi" name="bmi" value={
      (inputs.weight/inputs.height)
    } onChange={handleChange} onBlur={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              (KG/m<sup>2</sup>)
                </CCol>
                </CRow>
                    <br />          
                <CRow>
                <CCol xl={2} xs={12}>
                <label>SpO2</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' value={inputs.spo2} name="spo2" onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              %
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>RVS</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' value={inputs.rvs} name="rvs" onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Pulse</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' value={inputs.pulse} name="pulse" onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
             
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Respiration</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' name="respiration" value={inputs.respiration} onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              /min
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Systolic</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' value={inputs.systolic} name="systolic" onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              BP
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Diastolic</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' value={inputs.diastolic} name="diastolic" onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              BF
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Temperature</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' value={inputs.temperature} name="temperature" onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              <sup>o</sup>C
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Heart Rate</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' name="heart_rate"  value={inputs.heart_rate} onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              BPF
                </CCol>
                </CRow>
                <br />
                <CRow>
                <CCol xl={2} xs={12}>
                <label>MUAC</label>
                </CCol>
                <CCol xl={6} xs={12}>
    <CFormInput type='text' name="muac" value={inputs.muac} onChange={handleChange} />
                </CCol>
                <CCol xs={12} xl={3}>
              
                </CCol>
                </CRow>
                <br />
                <CRow>
<CCol xl={2} xs={12}>Comment</CCol>
                <CCol xs={12} xl={6}>
              <CFormTextarea id='comment' name='comment' value={inputs.comment} rows={4}></CFormTextarea>
                </CCol>
                </CRow>
                <br />
                <CRow>
                  <CCol xl={2}></CCol>
                        <CCol xs={12}  xl={6}>
                        <br />
                        { (permissions.indexOf("ADD_TRIAGE")) > -1? 
                          <Stack direction="row" spacing={1}> <LoadingButton size="small"
                           endIcon={<SendIcon />}
                           loading={loading}
                           loadingPosition="end"
                           variant="contained"
                           onClick={handleSubmit}
                         >
                           <span>Submit</span>
                         </LoadingButton>
                        
                        </Stack> : '' 
                        }
                        
                        </CCol>
                        </CRow>   
                 </DocsExample>
          
      </CCardBody>
      
       </CCardBody>
      </CCard>
        )
    }
export default triage