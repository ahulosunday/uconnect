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
  CCardFooter,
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
import { Chip } from '@mui/material'

const SurgeryPage = ()=>{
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
          const [patients, setpatients] =useState([])
          const [insurance, setInsurance] = useState([])
          const [ovalues, setOvalues] = useState('')
          const [amount, setAmount] = useState(0)
          const [datetime, setDatetime] = useState(0)
          let {id } = useParams()
          const [patient_insure_id, setpatient_insure_id ] = useState(0)
          const [inputs, setInputs] = useState({
    
          })

    useEffect(()=>{
        if( state ===null || (!(permissions.indexOf("DOCTOR") > -1))){
            navigate('/')
        }
        const load = e =>{
            if(permissions.indexOf("Nurse") > -1){
              setcanAdd(true) 
            }
            }
            load()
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
          
             const loadvisit = async e =>{
                        try{
                      await app.get(`/visits/get/${state['id']}`).then(res=>{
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
              <ImageUl id={state.id} />
            <CCardHeader>Theather</CCardHeader>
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
                                     <CTableHeaderCell>Done_triage?</CTableHeaderCell>
                                     <CTableHeaderCell>Visit_end_Date</CTableHeaderCell>
                                     <CTableHeaderCell>Status</CTableHeaderCell>
                                     <CTableHeaderCell>Date_Created</CTableHeaderCell>
                                     <CTableHeaderCell>Date_Updated</CTableHeaderCell>
                                    </CTableRow>
                                    </CTableHead>
                                    <CTableBody>
                                     { visit.length ===0?'': visit.map((item)=>(
                                     <CTableRow>
                                       <CTableDataCell>{patients?.hospital_id}</CTableDataCell>
                                       <CTableDataCell>{patients?.patient_status}</CTableDataCell>
                                     <CTableDataCell>
  {
  <Link to={`/surgery/`} title='Continues operation' state={{id: patients.id, type: patients.patient_type, name: patients.complete_name, hospital_id: patients.hospital_id, age: patients.date_of_birth, visit_id: item?.id, status: item?.status}}><Chip size='small' color='default' label={moment(item.date_visit_start).format('LL')}></Chip></Link>
}</CTableDataCell>
                 
  <CTableDataCell>{item.vtype}</CTableDataCell>
  <CTableDataCell> {(item.type)} </CTableDataCell>
  <CTableDataCell color={item.has_done_vitals? 'primary':'warning'}>{item.has_done_vitals? <><Chip title='view triage'  onClick={e=>{view(item.id)}} size="small" label='view triage' />
  </> : <em style={{color:'red'}}>Waiting</em>}</CTableDataCell>
  <CTableDataCell>
  {moment(item.date_visit_ended).format('ll')}
                                     
                                                         
  </CTableDataCell>
                                                      <CTableDataCell color={item.status === 'Ended'? 'warning':'primary'}>{item.status}</CTableDataCell>
                                                         <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                                                         <CTableDataCell>{moment(item.uodatedAt).format('lll')}</CTableDataCell>
                                                     </CTableRow>
                                      ))}
                                    </CTableBody>
                                 
                               </CTable>
        </DocsExample>
            </CCardBody>
            <CCardFooter></CCardFooter>
        </CCard>
    )
}
export default SurgeryPage