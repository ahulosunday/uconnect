import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import Badge from '@mui/material/Badge';
import Chip from '@mui/material/Chip';
import { Box, Pagination, Paper } from '@mui/material';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import { IconName } from "react-icons/fi"
import { FiAlertCircle } from "react-icons/fi";
import { FiInfo } from "react-icons/fi";
import moment from 'moment';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ImageUl from '../../components/staticImage';
import { BsBell } from 'react-icons/bs';
import { AiFillAlipayCircle, AiFillApple, AiFillBell, AiFillBulb, AiFillEye, AiFillFormatPainter, AiFillIdcard } from 'react-icons/ai';
import SetWeight from '../../components/setweight';
const Visits = () =>{
    const [data, setData] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const [canShow, setCanShow]= useState(false)
    const state  = useLocation().state
    const [page, setPage] = React.useState(1);
    const [status, setStatus] = useState('')
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id,
       department: currentUser?.department, date_visit_ended: new Date(), date_visit_start: new Date(),
    })
    const [value, setValue] = useState(0)
  const [visit, setVisit] = useState([])
  const [count, setCount] = useState(0)
  const [services, setServices] = useState([])
  const [amt, setAmt] = useState(0)

  const [diagnose, setDiagnose] = useState([])
  const [allergy, setAllergy] = useState([])
  const [complaint, setComplaint] = useState([])

  let amount = 0
  
  const {id} = useParams()


const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        
    }
    
    const handleChanges = async (e, value) => {
      setPage(value);
}
    
useEffect( ()=>{
  if(state === null || state.type === undefined || state.id === undefined){
    navigate('/')
  }
const patientinfo = async e =>{
  await app.get(`/patient/${state.id}`).then( async res=>{
          setData(res.data)
    
          await app.get(`/visits/get/${res.data.id}`).then(respose=>{
            setVisit(respose.data)
            setStatus(respose.data[0].status)
            setValue(respose.data[0].id)
          
            }).catch(res=>{
      
            })
      
  })
}
patientinfo()

const service = async e =>{
  try{
  await app.get('/service').then(res=>{
    setServices(res.data)
  })
  }catch(err){
   }
}
service()
}, [permissions, count, page])
 
const handleVisit= async(value, e)=>{
  try{
    await app.get(`/diagnose/2/${value}/1/1/1/1/1`).then(res=>{
      setDiagnose(res.data)
      
    })
    await app.get(`/allergies/${data.id}`).then(o=>{
    setAllergy(o.data)
    })
    await app.get(`/complaint/${data.id}`).then(ox=>{
      setComplaint(ox.data)
    })
  }catch(err){

  }
  
}
const handleAmount = async(e, value) =>{
await app.get(`/service/${e.target.value}`).then(op=>{
  setAmt(op.data.price)
})

}
const view = async (value, e) =>{
     await app.get(`/selectbyID/${value}`).then(res=>{
    navigate('/triage/view/patient/1', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}})
     })
}
 const handleSubmit = async e =>{
  try{
    setLoading(true)
    inputs.ante_natal_id = (state.type === 'Antenatal')? state.id: null
    inputs.admission_id = null// req.body.admission_id,
    inputs.has_done_vitals =null// req.body.has_done_vitals,
    inputs.immunization_id = null // req.body.immunization_id,
    inputs.consultation_id = null //req.body.consultation_id,
    inputs.patient_id = data?.id
    inputs.category = data?.patient_status // document.getElementById('category').value
    inputs.status = document.getElementById('status').value
    inputs.time_visit = document.getElementById('time_visit').value
    inputs.date_visit_start = document.getElementById('date_visit_start').value
   // inputs.service_id = document.getElementById('service').value
    inputs.vtype = document.getElementById('vtype').value
    inputs.category = document.getElementById('category').value
     inputs.profession = document.getElementById('profession').value
     inputs.date_visit_ended = document.getElementById('date_visit_ended').value
     inputs.type = document.getElementById('type').value
     //inputs.amount = document.getElementById('amount').value
     if(inputs.time_visit ==='') 
     {
      showToastMessage('Time can not be empty', 'error')
      setLoading(false)
       return false
     }
      await app.post('/visits', inputs).then(res=>{
      showToastMessage('Visit created successfully', 'success')
      setLoading(false)
      navigate('/VisitComplete/', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}})
      //window.location.reload();
    })
    .catch(err=>{
      setLoading(false)
    })
  }
  catch(err){
    setLoading(false)
  showToastMessage(err, 'error')
  }
 }
 const handleClosed =  async (index, e) =>{
  try{
    var i = confirm('You are about to end this visit?')
    if(!i) return false
    await app.put('/visits/visit/', { id: index, date_visit_ended: moment(new Date()).format('YYYY-MM-DD hh:mm:ss') }).then(res=>{
      setCount(100)
      showToastMessage('Visit ended and closed successully ...', 'success')

    }).catch(resp=>{

    })
  }
  catch(err){

  }
 }
 const triage = async (value, e )=>{
    await app.get(`/selectbyID/${value}`).then(res=>{
   navigate(`/triages/${value}`, {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}} )
 })
}

 const Ante_Natal_triage = async(value, e) =>{
    await app.get(`/selectbyID/${value}`).then(res=>{
     navigate('/patient/details/ante/natal/add/1', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}} )
    })
  
 }

 const goback = () =>{
  history.back();
 }
   
        return (
          <CCard>
           
        <ImageUl id={state.id} />
          <div style={{fontFamily:'cursive'}}>
            {(permissions.indexOf("ADD_VISITS") > -1) &&
         <Accordion defaultExpanded>
              <AccordionDetails style={{fontFamily:'sans-serif'}}>
                <Typography style={{backgroundColor:'white'}}>
                  <CRow>
                          <CCol xs={12} style={{fontSize:'12px'}}>
                         <CCard className="mb-12" >
                           <CCardBody className='validateForm'>
                             <DocsExample add={'Create visits for ' + data.complete_name}> 
                           <CRow>
                           <CCol xs={12} xl={12}>
                           
                       Patient Type
                       <RadioGroup
                         name="patient_type"
                         id='patient_type'
                        
                       >
                         <FormControlLabel value={data?.patient_type}  checked={true} control={<Radio />} label={data.patient_type} />
                       </RadioGroup>
                        </CCol>
                           </CRow>
                             <CRow >
                             <CCol xs={12} xl={3}>
                                 <label>Date visit starts</label>
                                 <AiFillAlipayCircle />
                                 <CFormInput name='date_visit_start' value={moment(inputs?.date_visit_start).format('YYYY-MM-DD')}  type='date' id='date_visit_start'/>
                               </CCol>
                               <CCol xs={12} xl={3}>
                                 <label>Time</label>
                                 <AiFillFormatPainter  />
                                 <CFormInput name='time_visit' value={inputs?.time_visit}  type='time' id='time_visit' step={2} format={'HH:mm:ss'}/>
                               </CCol>
                               <CCol xs={12} xl={3}>
                            <label> PatientID</label>
                            <AiFillIdcard />
                            <CFormInput type="text" id="ids" name='fulname' readOnly value={data?.hospital_id}
                           style={{width: '100%', borderTop:'none'}} />
                             </CCol>
                             <CCol xs={12} xl={3}>
                            <label> Patient Name</label>
                            <AiFillBulb />
                            <CFormInput type="text" id="ids" name='fulname' readOnly value={data?.complete_name}
                           style={{width: '100%', borderTop:'none'}} />
                             </CCol>
                             </CRow>
                             <CRow>
                             
                               <CCol xs={12} xl={6}>
                          Reason for visits
                          <CFormTextarea rows={1} name="type" id='type' value={inputs.type} ></CFormTextarea>
                         
                          </CCol>
                              <CCol xl={6} xs={12}>
                                <label>Visit Type</label>
                                <CFormSelect  name='vtype' id='vtype'
                                value={inputs?.vtype}>
                                  <option disabled>--select--</option>
                                <option value={'New Patient'}>New Patient</option>
                                <option value={'Follow-up'}>Follow-up</option>
                                <option value={'Consultation'}>Consultation</option>
                                <option value={'Routine Check-up'}>Routine Check-up</option>
                                <option value={'Annual Physical'}>Annual Physical</option>
                                <option value={'Pre-operative'}>Pre-operative</option>
                                <option value={'Post-operative'}>Post-operative</option>
                                <option value={'Dental Cleaning'}>Dental Cleaning</option>
                                <option value={'Maternity Check-up'}>Maternity Check-up</option>
                                <option value={'Specialist Referral'}>Specialist Referral</option>
                                <option value={'Prescription Refill'}>Prescription Refill</option>
                                <option value={'Counseling Session'}>Counseling Session</option>
                                <option value={'Therapy Session'}>Therapy Session</option>
                                <option value={'Screening'}>Screening</option>
                                <option value={'Vaccination'}>Vaccination</option>
                                <option value={'Diagnostic Testing'}>Diagnostic Testing</option>
                                <option value={'Wellness Visit'}>Wellness Visit</option>
                                </CFormSelect>
                              </CCol>
                             </CRow>
                             <CRow>
                              
                               <CCol xs={12} xl={6}>
                                 <label>Patient Status</label>
                                 <CFormInput name='category' value={data?.patient_status} id='category'  />
                           
                               </CCol>
                               
                               <CCol xs={12} xl={6}>
                                 <label>To see who (Professional)</label>
                                 <CFormSelect name='profession' value={inputs?.profession} type='text' id='profession' >
                                 <option disabled>--select--</option>
                               <option value={'Nurse'}>Nurse</option>
<option value={'Medical Practitioner'}>Medical Practitioner</option>
<option value={'Obstetrics and gynaecologist'}>Obstetrics and gynaecologist</option>
<option value={'General Practitioner'}>General Practitioner</option>
<option value={'Optician'}>Optician</option>
<option value={'Ophthalmologist'}>Ophthalmologist</option>
<option value={'Urologist'}>Urologist</option>
<option value={'Pediatrician'}>Pediatrician</option>
<option value={'Cardiologist'}>Cardiologist</option>
<option value={'Orthopaedist'}>Orthopaedist</option>
<option value={'Theater'}>Theater</option>
<option value={'Neurologist'}>Neurologist</option>
<option value={'Endocrinologist'}>Endocrinologist</option>
<option value={'Gastroenterologist'}>Gastroenterologist</option>
<option value={'General Practional'}>General Practional</option>
<option value={'Oncologist'}>Oncologist</option>
<option value={'Physiotherapist'}>Physiotherapist</option>
                                  </CFormSelect>
                               </CCol>
                           
                             </CRow>
                             <CRow>
                             <CCol xl={6} xs={12}>
                               <label>Date Visit end</label>
                 <CFormInput type='date' name="date_visit_ended" value={moment(inputs?.date_visit_ended).format('YYYY-MM-DD')} id='date_visit_ended' />
                             </CCol>
                            
                               <CCol xs={12} xl={6}>
                                 <label> status</label>
                                 <CFormSelect name='status' type='text'  value={inputs?.status} placeholder='ongoing' id='status' >
                                 <option disabled>--select--</option>
                                  <option value={'Ongoing'}>Ongoing</option>
                                  {/*<option value={'Ended'}>Ended</option>*/}
                                  </CFormSelect>
                               </CCol>
                               
                             </CRow>
                             {/*
                             <CRow>
                            
                          <CCol xl={6} xs={12}>
                                <label>Service Name</label>
                                <CFormSelect name='service' id='service' onChange={         handleAmount} value={inputs.service}>
                                    <option>--select--</option>
                                   {
                                    services.map((item)=>{
                                      return(
                                        <option value={item.id}>{item.name}</option>
                                      )
                                    })
                                   }
                                </CFormSelect>
                              </CCol>
                          <CCol xs={12} xl={6}>
                            <label>Price</label>
                            <CFormInput name='amount' value={amt} id='amount' readOnly />
                          </CCol>
                          
                  
                              
                              
                             </CRow>
                           
                 */}
                             <CRow>
                        <CCol xs={12}  xl={6}>
                        <br />
                         {data.patient_status ==='Deceased'?'': (permissions.indexOf("ADD_VISITS")) > -1? 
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
                              </CCard>
                              </CCol>
                              </CRow>
                </Typography>
              </AccordionDetails>
          </Accordion>
          }
          {( (permissions.indexOf("ADD_TRIAGE") > -1)) &&
            <Accordion defaultExpanded>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel2-content"
               
                id="panel1-header"
              >
                
                Recent visits
              
              
              </AccordionSummary>
              <AccordionDetails>
                <Typography >
            
               <CRow>
                
                <CCol xl={12}>
                <DocsExample add='Recent visits'>
                <Typography >
              <CTable border={1} striped style={{fontSize:'11px'}}>
                <CTableHead >
                <CTableRow>
                  <CTableHeaderCell style={{width: 1200}}>
                    Date_of_Visit
                  </CTableHeaderCell>
                  <CTableHeaderCell>Time_of_Visit</CTableHeaderCell>
                  
                  
                  <CTableHeaderCell style={{width: 400}}>
                  To_whom_to_see
                  </CTableHeaderCell>
                 
                  <CTableHeaderCell style={{width: 400}}>
                  Category
                  </CTableHeaderCell>
                      
                  <CTableHeaderCell colSpan={4} style={{width:'100px'}} >
                    Reason_for_visit
                  </CTableHeaderCell>
                  <CTableHeaderCell style={{width:'300px'}}>
                    Date_Visit_ended
                  </CTableHeaderCell>
                  <CTableHeaderCell colSpan={3}></CTableHeaderCell>
                </CTableRow>
                </CTableHead>
                <CTableBody>
            
      {
        visit.length === 0? '': visit.map((item)=>{
          return(
      <CTableRow style={{fontFamily:'sans-serif'}}>
                  <CTableDataCell><Link style={{textDecoration:'none'}} to={'/patient/details/1'} state={{id: data.id, visit_id: item.id, status: item.status}} title='View more transaction'> Visit Date: {moment(new Date(item.date_visit_start)).format('ll')}
    </Link>
                  </CTableDataCell>
                  <CTableDataCell>{item.time_visit}</CTableDataCell>
                  
                  <CTableDataCell>
                    {item.professional}
                  </CTableDataCell>
                 
                  <CTableDataCell>
                    {(item.vtype)}
                  </CTableDataCell>
                  
                  <CTableDataCell colSpan={4}>
                  
                  {item.type}
                   
                  </CTableDataCell>
                  <CTableDataCell>
                   {moment(new Date(item.date_visit_ended)).format('ll')}
                  </CTableDataCell>
                  <CTableDataCell>
                  
                  { (item.status === 'Ended')?
                   '':<Chip color='warning' onClick={e=>{handleClosed(item.id)}} title='Closed'  size="small" label='Active' ></Chip>
                  }
                  </CTableDataCell>
                  <CTableDataCell>
                  {item.has_done_vitals?
                   <AiFillEye style={{cursor:'pointer'}} onClick={e=>{view(item.id)}} size={16} />
                        :<>{(permissions.indexOf("ADD_TRIAGE") > -1) &&
                        <Chip style={{backgroundColor:'red', color:'white'}} title='Create new triage' onClick={e=>{triage(item.id)}} label='Triage' size="small" />
                        }</>
                   }
                    </CTableDataCell>
                   <CTableDataCell>
                   {item.category === 'Antenatal'? <Chip onClick={e=>{Ante_Natal_triage(item.id)}} label='Ante Natal' title='Ante Natal' size="small" />: ''
                   }
                  </CTableDataCell>
                </CTableRow>
          )
        })
      }
                </CTableBody>
      
              </CTable>
             
              <Stack spacing={2}>
                    <Pagination count={data.totalPages} page={page} onChange={handleChanges} variant="outlined" shape="rounded"  color="secondary" />
                  </Stack>

              </Typography>
            </DocsExample>
                </CCol>
               </CRow>
{/*
                     <CRow>
                    <CCol xl={12}>
                  <DocsExample add='Summary' >
                  <CTable border={1} striped style={{fontSize:'11px'}}>
                    <CTableHead>
                      <CTableRow>
                         <CTableDataCell></CTableDataCell>
                        <CTableDataCell style={{width:400}}>
                          Date                        
                        </CTableDataCell>
                        <CTableDataCell style={{width:700}}>
                          Activities                   
                        </CTableDataCell>
                        <CTableDataCell>Remark</CTableDataCell>
                      </CTableRow>
                      </CTableHead>
                      <CTableBody>
                        
                    {
                       allergy.map((item)=>{
                      return(
                        <CTableRow>
                          <CTableDataCell><Chip color='warning' label='Allergy' size='small'></Chip></CTableDataCell>
                          <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                          <CTableDataCell>{item.allergen}</CTableDataCell>
                          <CTableDataCell>{item.notes}</CTableDataCell>
                        </CTableRow>
                      )
                       })
                    }
                   {
                   
                    diagnose.map((op)=>{
                      return(
                        <CTableRow style={{color:'InactiveCaptionText'}}>
                          <CTableDataCell>
                          <Chip color='default' label='Diagnosis' size='small'></Chip>
                            </CTableDataCell>
                          <CTableDataCell>{moment(op.createdAt).format('llll')}</CTableDataCell>
                          <CTableDataCell>{op.type ==='ICD10'? op.icd10_disease
.diagnosis: op.icpc2_disease.diagnosis}</CTableDataCell>
<CTableDataCell>{op.notes}</CTableDataCell>
                        </CTableRow>
                      )

                    })
                   }
                   {
                    complaint.map((item)=>{
                      return(
                        <CTableRow>
                          <CTableDataCell><Chip color='default' label='Complaint' size='small'></Chip></CTableDataCell>
                          <CTableDataCell>{moment(item.createdAt).format('llll')}</CTableDataCell>
                          <CTableDataCell>{item.complaint}</CTableDataCell>
<CTableDataCell>{item.notes}</CTableDataCell>
                        </CTableRow>
                      )
                       })
                   }
                   </CTableBody>
                   </CTable>
                  </DocsExample>
                </CCol>
                  </CRow>
                  */}
                </Typography>
                
              </AccordionDetails>
            </Accordion>
}
          <br></br>
    <p style={{textAlign:'left', marginLeft:4}}><Chip label='Back' onClick={goback} ></Chip></p>
          </div>
          
        </CCard>
        );
      }
      
export default Visits