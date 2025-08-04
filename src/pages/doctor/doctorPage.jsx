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
import { AiFillEye } from 'react-icons/ai';

 const doctorHome = () =>{
  const [samle, setSample] = useState([])
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState([])
         const [visit, setVisit] = React.useState([]);
          const [open , setOpen] = useState(false)
       const [regions, setRegion] = useState([])
       const [patient, setPatient] = useState([])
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
      const [patients, setpatients ] = useState([])
      
      const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

    useEffect(()=>{
        if( state ===null || (!(permissions.indexOf("DOCTOR") > -1))){
            navigate('/')
        }
        const loadPatient = async e =>{
          try{
         await app.get(`patient/${state?.id}`)
                  .then(res=>{
                    setpatients(res.data)
                    /* navigate('/doctor/',{state: {id: res.data.id, type: res.data.patient_type, name: res.data.complete_name, hospital_id: res.data.hospital_id, age: res.data.date_of_birth  }})
                     */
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
           
             const loadvisit = async e =>{
                        try{
                      await app.get(`/visits/get/${state?.id}`).then(res=>{
                        setVisit(res.data)
                        
                      })
                        }catch(err){
            
                        }
                      }
                      loadvisit()

    }, [])
const view = async (value, e) =>{
  
     await app.get(`/selectbyID/${value}`).then(res=>{
    navigate('/triage/view/patient/1', {state: {id: patients.id, type: patients.patient_type, name: patients.complete_name, hospital_id: patients.hospital_id, age: patients.date_of_birth}})
     })
}
    return(
        <CCard>
             <ImageUl id={state?.id} />            
           <CCardBody>
            <DocsExample add='Recent visits' >
              <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
                
                <CTableHead>

                   <CTableRow>
                    <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                    <CTableHeaderCell>Class</CTableHeaderCell>
                    <CTableHeaderCell>Last_Date_Visited</CTableHeaderCell>
                    <CTableHeaderCell>Category/Type</CTableHeaderCell>
                    <CTableHeaderCell>Reason_for_visit</CTableHeaderCell>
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
                      <CTableDataCell>   {canAdd &&
                              <Link title='Transaction proceeds' to={`/consulting/${item.id}`} state={{id: patients?.id, type: patients?.patient_type, name: patients?.complete_name, hospital_id: patients?.hospital_id, age: patients?.date_of_birth, status: item.status}}>{patients?.hospital_id}
                              
                              </Link>}</CTableDataCell>
                      <CTableDataCell>{patients?.patient_status}</CTableDataCell>
                    <CTableDataCell>
                   {moment(item.date_visit_start).format('LL')}</CTableDataCell>

                                      <CTableDataCell>{item.vtype}</CTableDataCell>
                                      <CTableDataCell> {(item.type)} </CTableDataCell>
                                     
                                      <CTableDataCell>
                                      {moment(item.date_visit_ended).format('ll')}
                    
                                        
                                        </CTableDataCell>
                                     <CTableDataCell color={item.status === 'Ended'? 'warning':'primary'}>{item.status}</CTableDataCell>
                                        <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                                        <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                                         <CTableDataCell color={item.has_done_vitals? '':'warning'}>{item.has_done_vitals? <><AiFillEye style={{cursor:'pointer'}} onClick={e=>{view(item.id)}} size={16} label='view triage' />
                                      </> : <em style={{color:'red'}}>Waiting</em>}</CTableDataCell>
                                    </CTableRow>
                     ))}
                   </CTableBody>
                
              </CTable>
            </DocsExample>
           </CCardBody>
        </CCard>
        
    )
 }
 export default doctorHome