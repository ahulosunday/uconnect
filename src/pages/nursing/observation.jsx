import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Accordion, AccordionDetails, AccordionSummary, Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import Menu from '@mui/material/Menu';
import { formatCurreny } from '../../components/formatCurrency';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const ObservationList =() =>{
const [admission, setAdmission] = useState([])
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState(false)
         const [observation, setObservation] = React.useState([]);
          const [open , setOpen] = useState(true)
       const [regions, setRegion] = useState([])
       const [lga, setLga] = useState([])
       const [states, setstate] = useState([])
       const [dependant, setDataDependant] = useState([])
       const [country, setcountry] = useState([])
       const [patient, setPatient] = useState([])
       const [data, setData] = useState([])
       const [dataHmo, setDataHmo] = useState([])
       const [patient_insurance_id, setpatient_insurance_id] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [value, setValue] = useState([])
      const [insurance, setInsurance] = useState([])
      const [ovalues, setOvalues] = useState('')
      const [amount, setAmount] = useState(0)
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
      const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

    useEffect(()=>{

     if(state === null ||  id === null){
      navigate('/')
     }
     if(state.Discharged !== 'Discharged'){
      setcanAdd(true)
     }
     if(state?.status === 'Ended'){
      setOpen(false)
     }
     const getOne = async e =>{
      try{
        await app.get(`/getOne/1/${id}`).then(res=>{
          setAdmission(res.data)
        })
      }catch(err){
        showToastMessage(err, 'error')
      }
     }
     getOne()
     
     const viewlist = async e =>{
      try{
        await app.get(`/observationlist/view/${state.state}`).then(res=>{
          setObservation(res.data)
          
        })
      }catch(err){
        showToastMessage(err, 'error')
      }
     }
     viewlist()

    }, [])
    const handleSubmit = async e =>{
      try{
        inputs.patient_id = admission.patient_id
        inputs.visit_id = admission.visit_id
        inputs.admission_id = admission.id
        inputs.staff_id = currentUser.id
        inputs.bmi = document.getElementById('bmi').value
        await app.post('/post/obervation/', inputs).then(res=>{
          showToastMessage('Observation posted ', 'success')
        })
      }catch(err){
        showToastMessage(err, 'error')
      }
    }
    const goback = ()=>{
      history.back();
    }
    return(
      <CCard>
        <ImageUl id={state.state} />
        <CCardBody>
           <Chip size='small' color='default' onClick={goback} label='Back' ></Chip>
          <Accordion>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1-content"
                          
                        >
                          <Typography style={{fontFamily:'cursive'}}>New Observation</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          
          <DocsExample add='Observation'>
       <CRow>
        <CCol xl={6}>
          <label>Weight</label>
          <CFormInput type='number' name='weight' id='weight' onChange={handleChange} value={inputs.weight} />
        </CCol>
        <CCol xl={6}>
          <label>Height</label>
          <CFormInput type='number' name='height' id='height' onChange={handleChange} value={inputs.height} />
        </CCol>
       </CRow>
       <CRow>
        <CCol xl={6}>
          <label>BMI</label>
        <CFormInput name='bmi' id='bmi' value={(inputs.weight/inputs.height)} />
        </CCol>
        <CCol xl={6}>
          <label>Rvs</label>
          <CFormInput name='rvs' type='number' id='rvs' onChange={handleChange} value={inputs.rvs} />
        </CCol>
       </CRow>
       <CRow>
        <CCol xl={6}>
          <label>Pulse</label>
          <CFormInput type='number' name='pulse' id='pulse' onChange={handleChange} value={inputs.pulse} />
        </CCol>
        <CCol xl={6}>
          <label>Respiration</label>
          <CFormInput type='number' name='respiration' id='respiration' onChange={handleChange} value={inputs.respiration} />
        </CCol>
       </CRow>
       <CRow>
        <CCol xl={6}>
          <label>Systolic</label>
          <CFormInput type='number' name='systolic' id='systolic' onChange={handleChange} value={inputs.systolic} />
        </CCol>
        <CCol xl={6}>
          <label>Diastolic</label>
          <CFormInput type='number' name='diastolic' id='diastolic' onChange={handleChange} value={inputs.diastolic} />
        </CCol>
       </CRow>
       <CRow>
        <CCol xl={6}>
          <label>Heart_rate</label>
          <CFormInput type='number' name='heart_rate' id='heart_rate' onChange={handleChange} value={inputs.heart_rate} />
        </CCol>
        <CCol xl={6}>
          <label>Spo2</label>
          <CFormInput type='number' name='spo2' id='spo2' onChange={handleChange} value={inputs.spo2} />
        </CCol>
       </CRow>
       <CRow>
        <CCol xl={6}>
          <label>Muac</label>
          <CFormInput name='muac' id='muac' onChange={handleChange} value={inputs.muac} />
        </CCol>
        <CCol xl={6}>
          <label>Temperature</label>
          <CFormInput name='temperature' id='temperature' onChange={handleChange} value={inputs.temperature} />
        </CCol>
        </CRow>
        <CRow>
        <CCol xl={6}>
          <label>Comment</label>
          <CFormTextarea rows={5} name='comment' id='comment' onChange={handleChange} value={inputs.comment} ></CFormTextarea>
        </CCol>
       
        <CCol xl={6}>
          <label>Observation</label>
          <CFormTextarea rows={5} name='observation' id='observation' onChange={handleChange} value={inputs.observation} ></CFormTextarea>
        </CCol>
       
       </CRow>
       <CRow>
           <CCol>
               <br></br>
               {(canAdd && open)?
                <Stack direction="" spacing={1}> <LoadingButton size="small"
                                      endIcon={<SendIcon />}
                                      loading={loading}
                                      loadingPosition="end"
                                      variant="contained"
                                      onClick={handleSubmit}
                                    >
                                      <span>
                                     Save</span>
                                    </LoadingButton>        
                                  
                                   
                                   </Stack>
:''}
           </CCol>
       </CRow>
        </DocsExample>
            </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel2-content"
               
                id="panel1-header"
              >Observation List</AccordionSummary>
              <AccordionDetails>
<DocsExample add='Observation List'>
<CTable striped style={{fontFamily:'cursive', fontSize: '12px'}}>
  <CTableHead>
    <CTableRow>
      <CTableHeaderCell>PatientID</CTableHeaderCell>
      <CTableHeaderCell>AdmissionID</CTableHeaderCell>
      <CTableHeaderCell>Weight</CTableHeaderCell>
      <CTableHeaderCell>Height</CTableHeaderCell>
      <CTableHeaderCell>bmi</CTableHeaderCell>
      <CTableHeaderCell>rvs</CTableHeaderCell>
      <CTableHeaderCell>pulse</CTableHeaderCell>
      <CTableHeaderCell>respiration</CTableHeaderCell>
      <CTableHeaderCell>temperature</CTableHeaderCell>
      <CTableHeaderCell>systolic</CTableHeaderCell>
      <CTableHeaderCell>diastolic</CTableHeaderCell>
      <CTableHeaderCell>heart_rate</CTableHeaderCell>
      <CTableHeaderCell>spo2</CTableHeaderCell>
      <CTableHeaderCell>muac</CTableHeaderCell>
      <CTableHeaderCell>Comment</CTableHeaderCell>
      <CTableHeaderCell>Observation</CTableHeaderCell>
      <CTableHeaderCell>Attended_By</CTableHeaderCell>
      <CTableHeaderCell>Created_At</CTableHeaderCell>
      <CTableHeaderCell>Updated_At</CTableHeaderCell>
    </CTableRow>
  </CTableHead>
  <CTableBody>
    {observation.length===0? '': observation.map((item)=>(
    <CTableRow>
      <CTableDataCell>{item.patient?.hospital_id}</CTableDataCell>
      <CTableDataCell>{item.admission?.id}</CTableDataCell>
      <CTableDataCell>{item.weight}</CTableDataCell>
      <CTableDataCell>{item.height}</CTableDataCell>
      <CTableDataCell>{item.bmi}</CTableDataCell>
      <CTableDataCell>{item.rvs}</CTableDataCell>
      <CTableDataCell>{item.pulse}</CTableDataCell>
      <CTableDataCell>{item.respiration}</CTableDataCell>
      <CTableDataCell>{item.temperature}</CTableDataCell>
      <CTableDataCell>{item.systolic}</CTableDataCell>
      <CTableDataCell>{item.diastolic}</CTableDataCell>
      <CTableDataCell>{item.heart_rate}</CTableDataCell>
      <CTableDataCell>{item.spo2}</CTableDataCell>
      <CTableDataCell>{item.muac}</CTableDataCell>
      <CTableDataCell>{item.comment}</CTableDataCell>
      <CTableDataCell>{item.observation}</CTableDataCell>
      <CTableHeaderCell>{item?.user?.email}</CTableHeaderCell>
      <CTableDataCell>{item.createdAt}</CTableDataCell>
      <CTableDataCell>{item.updatedAt}</CTableDataCell>
      
    </CTableRow>
    ))}
  </CTableBody>
</CTable>
</DocsExample>
              </AccordionDetails>
        </Accordion>
        </CCardBody>
      </CCard>
    )
}
export default ObservationList