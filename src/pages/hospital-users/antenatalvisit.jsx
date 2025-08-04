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
 import { AiFillApple, AiFillBell } from 'react-icons/ai';
 
 const AntenalVisits = () =>{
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

useEffect(()=>{
    const patientinfo = async e =>{
  await app.get(`/patient/${state.id}`).then( async res=>{
          setData(res.data)
    
          await app.get(`/visits/get/${res.data.id}`).then(respose=>{
            setVisit(respose.data)
            setStatus(respose.data[0].status)
            setValue(respose.data[0].id)
           // console.log(respose.data[0].id)
            //console.log(respose.data[0].status)
            }).catch(res=>{
        //showToastMessage('Error occred while loading data.', 'error')
            })
    //${page}/${per_page}     
  })
}
patientinfo()
}, [])

 const Ante_Natal_triage = async(value, e) =>{
    await app.get(`/selectbyID/${value}`).then(res=>{
     navigate('/patient/details/ante/natal/add/1', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}} )
    })
  
 }

 const view = async (value, e) =>{
      await app.get(`/selectbyID/${value}`).then(res=>{
     navigate('/triage/view/patient/1', {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}})
      })
 }

  const triage = async (value, e )=>{
     await app.get(`/selectbyID/${value}`).then(res=>{
    navigate(`/triages/${value}`, {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}} )
  })
 }
 const reg = async(value, e )=>{
    await app.get(`/selectbyID/${value}`).then(res=>{
    navigate(`/patient/details/antenatal/add`, {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}} )
  })
    
 }
   return(
    <CCard>
    <ImageUl id={state?.id} />
 <DocsExample add='Recent visits'>
                <Typography>
              <CTable border={1} striped style={{fontSize:'11px'}}>
                <CTableHead >
                <CTableRow>
                  <CTableHeaderCell style={{width: 300}}>
                    Date_of_Visit
                  </CTableHeaderCell>
                  <CTableHeaderCell style={{width: 400}}>
                    Is_done_Triage
                  </CTableHeaderCell>
                  
                  <CTableHeaderCell style={{width: 400}}>
                  To_whom_to_see
                  </CTableHeaderCell>
                 
                  <CTableHeaderCell style={{width: 400}}>
                  Category
                  </CTableHeaderCell>
                  <CTableHeaderCell style={{width: 400}}>
                  Patient_Status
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
      <CTableRow style={{fontFamily:'unset'}}>
                  <CTableDataCell>
                     {item.status === 'Ended'?"":<Link to={'/patient/details/1'} state={{id: data.id, visit_id: item.id, status: item.status}} title='View more transaction'><Chip size='small' label=  {moment(new Date(item.date_visit_start)).format('ll')}
                  /></Link>}
                  </CTableDataCell>
                  <CTableDataCell>
                    {(item.has_done_vitals? 'Done': 'Waiting')}
                  </CTableDataCell>
                  <CTableDataCell>
                    {item.professional}
                  </CTableDataCell>
                 
                  <CTableDataCell>
                    {(item.vtype)}
                  </CTableDataCell>
                  <CTableDataCell>
                   {item.category}
                  </CTableDataCell>
                  <CTableDataCell colSpan={4}>
                  
                  {item.type}
                   
                  </CTableDataCell>
                  <CTableDataCell>
                   {moment(new Date(item.date_visit_ended)).format('ll')}
                  </CTableDataCell>
                  <CTableDataCell>
                  
                  {item.status}
                  </CTableDataCell>
                  <CTableDataCell>
                
                  {(item.status === 'Ongoing' && data.gender === 'Female')?
                  <Chip label='Register' onClick={e=>{reg(item.id)}}></Chip>
                  :''}
                   </CTableDataCell>
                   <CTableDataCell>
                {/*<Chip onClick={e=>{Ante_Natal_triage(item.id)}} label='Ante Natal' title='Ante Natal' size="small" /> */}
                  </CTableDataCell>
                </CTableRow>
          )
        })
      }
                </CTableBody>
      
              </CTable>
             
              </Typography>
            </DocsExample>
</CCard>
    )
}
export default AntenalVisits