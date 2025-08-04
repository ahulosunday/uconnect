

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
const Observation = () =>{
    
        const [msg, setMsg] = useState('');
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [disabled, setdisabled] = React.useState(false) 
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

    const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
    let { id } = useParams();
         
    useEffect( ()=>{
    if(!(permissions.indexOf("ADD_ANTENATAL_OBSERVATION") > -1)){
    navigate('/')
       }
    if((id === null)||(id === '0')){

    }else{
    const view = async e =>{
     await app.get(`/observation/1/one/${id}`).then(res=>{
     setInputs(res.data)
     setdisabled(true)
     }).catch(err=>{})
    }
    view()
    }
    
    }, [permissions])
 const handleSubmit = async e =>{
  try{
    inputs.patient_id = state['id']
    inputs.visit_id = state['visit_id']
    inputs.ante_natal_id =  state['id']
    await app.post('/observation/add/', inputs).then( res=>{
     showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
     navigate('/observation/list/list/1', {state:state})
    }).catch(err=>{})

  }catch(err){

  }

 }
const goback = ()=>{
  history.back();
}
        return (
          <CCard>
            <ImageUl id={state['id']} />
         <CCardHeader><Chip label='Back' onClick={goback} ></Chip></CCardHeader>
    <CTable>
      
     
                  
               <CRow  >
             <CCol xs={12} style={{fontSize:'12px'}}>
            <CCard className="mb-12" >
              <CCardBody className='validateForm' style={{fontFamily:'cursive'}}>
               
                <DocsExample add='OBSERVATION'> 
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Mother Condition</label>
                </CCol>
                <CCol xl={10} xs={12}>
    <CFormTextarea rows ='6' value={inputs.mother_condition} name="mother_condition" onChange={handleChange} ></CFormTextarea>
                </CCol>
                </CRow>
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Continuation Sheet</label>
                </CCol>
                <CCol xl={10} xs={12}>
    <CFormTextarea rows={5} name="continuation_sheet" value={inputs.continuation_sheet}  onChange={handleChange} >
      </CFormTextarea>
                </CCol>
                
                </CRow>
                <CRow>
                <CCol xl={2} xs={12}>
                <label>Doctor Comments</label>
                </CCol>
                <CCol xl={10} xs={12}>
    <CFormTextarea name="doctor_comments" value={inputs.doctor_comments} onChange={handleChange} ></CFormTextarea>
                </CCol>
                </CRow>

                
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
                           disabled={disabled}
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
      </CCard>
      </CCol>
      </CRow>
      </CTable>
       </CCard>
        )
    }
export default Observation
/*
router.post('/observation/add/', requireJsonContent, antenatal_observation.add)
router.put('/observation/updates/', requireJsonContent, antenatal_observation.updates)
router.delete('/observation/deletes/', requireJsonContent, antenatal_observation.deletes)
router.get('/observation/view/:patient_id', antenatal_observation.viewByPatientId)
router.get('/observation/1/one/:id', antenatal_observation.getOne)
router.get('/observation/1/:visit_id/0', antenatal_observation.getOneByVisit)
router.get('observation/all/result/1/:patient_id', antenatal_observation.getAll )
*/
