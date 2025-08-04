import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { formatCurreny } from '../../components/formatCurrency';
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardHeader,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import ImageUl from '../../components/staticImage';
import moment from 'moment';
import { Chip } from '@mui/material';
import { BsArrowBarRight, BsArrowDown, BsSearch, BsSendArrowDown } from 'react-icons/bs';
import { AiFillApi, AiFillSetting } from 'react-icons/ai';

 const DoctorHome = () =>{
  const [sample, setSample] = useState(0)
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState([])
         const [visit, setVisit] = React.useState([]);
          const [open , setOpen] = useState(false)
       const [regions, setRegion] = useState([])
       const [patient, setPatient] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [value, setValue] = useState([])
      const [insurance, setInsurance] = useState([])
      const [ovalues, setOvalues] = useState('')
      const [amount, setAmount] = useState(0)
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patients, setpatients ] = useState([])
      const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

    useEffect(()=>{
     /*
        const loadPatient = async e =>{
          try{
         await app.get(`patient/${state?.id}`)
                  .then(res=>{
                    setpatients(res.data)
                
                    
                    })
                  .catch(err=>{
                  showToastMessage('Unable to load data, reasons: Invalid user found', 'error')
                  })
          }catch(err){

          }
        }
        loadPatient();
        
        const load = e =>{
            if(permissions.indexOf("DOCTOR") > -1){
              setcanAdd(true) 
            }
            }
            load()
           */
             const loadvisit = async e =>{
                        try{
                      await app.get(`/visit/${sample}`).then(res=>{
                        setVisit(res.data)
                      })
                        }catch(err){
            
                        }
                      }
                      loadvisit()

    }, [sample])

    const filter = async e =>{
      setSample(document.getElementById('input').value)
    }
const dispense = async(value, e) =>{
    try{
         await app.get(`patient/${value}`)
                  .then(res=>{
                         navigate('/prescription/',{state: {id: res.data.id, type: res.data.patient_type, name: res.data.complete_name, hospital_id: res.data.hospital_id, age: res.data.date_of_birth  }})          
                    })
          }catch(err){
          showToastMessage(err, 'error')
          }
}
const view = async (value, e) =>{
     
     await app.get(`/selectbyID/${value}`).then(res=>{
      const p = (res.data.patient)
    navigate('/triage/view/patient/1', {state: {id: p.id, type: p.patient_type, name: p.complete_name, hospital_id: p.hospital_id, age: p.date_of_birth, visit_id: value}})
     })
}
    return(
        <CCard>        
           <CCardBody>
            <CCol xl={1}> <BsSearch /></CCol>
            <CCol xl={6}>
              <CFormInput name='input' id='input' placeholder='Enter patient ID' onChange={filter}/> 
            </CCol>
            
            <DocsExample add='Recent visits' >
              <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                
                <CTableHead>

                   <CTableRow>
                    <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                    <CTableHeaderCell>Patient_Name</CTableHeaderCell>
                    <CTableHeaderCell>Class</CTableHeaderCell>
                    <CTableHeaderCell>Last_Date_Visited</CTableHeaderCell>
                    <CTableHeaderCell>Category/Type</CTableHeaderCell>
                    <CTableHeaderCell>Reason_for_visit</CTableHeaderCell>
                    <CTableHeaderCell>Done_triage?</CTableHeaderCell>
                    <CTableHeaderCell>Visit_end_Date</CTableHeaderCell>
                    <CTableHeaderCell>Status</CTableHeaderCell>
                    <CTableHeaderCell>Date_Created</CTableHeaderCell>
                    <CTableHeaderCell>Date_Updated</CTableHeaderCell>
                    <CTableHeaderCell></CTableHeaderCell>
                   </CTableRow>
                   </CTableHead>
                   <CTableBody>
                    { visit.length ===0?'': visit.map((item)=>(
                    <CTableRow>
                      <CTableDataCell>{item?.patient?.hospital_id}</CTableDataCell>
                       <CTableDataCell>{item?.patient?.complete_name}</CTableDataCell>
                      <CTableDataCell>{item?.patient?.patient_status}</CTableDataCell>
                    <CTableDataCell>{item.date_visit_start} </CTableDataCell>

                    <CTableDataCell>{item.vtype}</CTableDataCell>
                    <CTableDataCell> {(item.type)} </CTableDataCell>
                    <CTableDataCell color={item.has_done_vitals? 'primary':'warning'}>{item.has_done_vitals? <><Chip title='view triage'  onClick={e=>{view(item.id)}} size="small" label='view triage' />
                    </> : <em style={{color:'red'}}>Waiting</em>}</CTableDataCell>
                    <CTableDataCell>
                    {moment(item.date_visit_ended).format('ll')}
                    
                                        
                                        </CTableDataCell>
                <CTableDataCell color={item.status === 'Ended'? 'warning':'primary'}>{item.status}</CTableDataCell>
                <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                <CTableDataCell>
                    {item.status === 'Ended'? '': 
                    <Link to={`/consulting/${item.id}`} state={{id: item?.patient_id, status: item?.status}}>
                        <AiFillSetting size={20} /></Link>
                   
                    }</CTableDataCell>
                </CTableRow>
                     ))}
                   </CTableBody>
                
              </CTable>
            </DocsExample>
           </CCardBody>
        </CCard>
        
    )
 }
 export default DoctorHome