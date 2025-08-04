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
import SendIcon from '@mui/icons-material/Send';
import Select from 'react-select';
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
  CFormTextarea,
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
import LoadingButton from '@mui/lab/LoadingButton';
import Back from '../../components/back';
import { AiFillBell } from 'react-icons/ai';
import { BsCalendar2Day, BsSearch, BsSearchHeartFill } from 'react-icons/bs';

const Surgery =() =>{
   const [value, setValue] = useState([])
      const [loading, setLoading] = useState(false);
          const [canAdd, setcanAdd] = useState([])
             const [data, setData] = useState([])
             const [patient_type, setPatient_type] = useState('Cash')
            const [service_id, setservice_id]=useState([])
            const [getOne, setGetOne] = useState([])
          const [patient_prescription_id, setpatient_prescription_id] =useState(null)
          const [patient, setPatient] = useState([])
           const state  = useLocation().state
          const {currentUser, permissions } = useContext(AuthContext);
          const navigate = useNavigate()
          let datas = []
            const [inputs, setInputs] = useState({
         
               })

               useEffect(()=>{
                if(state === null ){
                    navigate('/')
                }
                if( state?.status === 'Ended'){
                    setcanAdd(false)
                }
             const viewRequest = async e =>{
                try{
                 await app.get(`/surgery/${state?.id}`).then(res=>{
                    setData(res.data)
                     
                 })
                }catch(err){
                    showToastMessage(err, 'error')
                }
             }
             viewRequest()
               const loadPatient = async e =>{
                try{
                 await app.get(`/patient/${state?.id}`).then(async res=>{
                    setPatient(res.data)
                    if(res.data.has_insurance !== 0){
                        await app.get(`/patient-insurance/1/${state?.id}`).then(resp=>{
                         setpatient_prescription_id(resp.data.id)
                         setPatient_type(resp.data.hmo.name)
                        })
                    }
                    
                 })
                }catch(err){
                    showToastMessage(err, 'error')
                }
               }
                loadPatient();
            const serviceId = async e =>{
                try{
                 await app.get('/service').then(res=>{
                    datas = (res.data).map((item)=>{
		     return Object.assign({
			label: item.name,
			value: item.id })
        })
                    setservice_id(datas)
                 })
                }catch(err){
                    showToastMessage(err, 'error')
                }
            }
            serviceId()
               }, [])
const handleChanges = async (value,e) =>{
    try{
    inputs.service_id = value
    await app.get(`/service/${value}`).then(res=>{
      setGetOne(res.data)

    })
    }catch(err){
        showToastMessage(err, 'error')
    }
}
const handleSubmit = async e =>{
    try{
        inputs.patient_id = state?.id
        inputs.patient_insurance_id = patient_prescription_id
        inputs.visit_id = state?.visit_id
        //inputs.service_id = document.getElementById('service_id').value.split(' ')[0]
        inputs.date_requested = moment(new Date()).format('YYYY-MM-DD hh:mm:ss')
        inputs.staff_id = currentUser.id
        inputs.notes = document.getElementById('notes').value
        inputs.deposit = document.getElementById('deposit').value
        inputs.patient_type = patient_type

        await app.post('/surgery/', inputs).then(res=>{
            showToastMessage('Posted successfuly', 'success')
        })
        window.location.reload()
    }catch(err){
        showToastMessage(err, 'error')
    }
}

    return(
        <CCard>
            <ImageUl id={state?.id} />
            <CCardBody>
                <DocsExample add='Intra-Operative Care'>
                    <CRow>
                        <CCol xl={6}><AiFillBell />
                            <label>Patient ID</label>
                            <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                {patient?.hospital_id + ' ' + patient?.complete_name}
                            </div>
                        </CCol>
                         <CCol xl={6}><BsCalendar2Day />
                             <label>Visit ID</label>
                            <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                000{state?.visit_id}
                            </div>
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                          
            <BsSearch />
     <Select
               options={service_id}
               onChange={opt => handleChanges(opt.value)}
             />
                        </CCol>
                         <CCol xl={6}>
                            <label>Service Code</label>
                            <CFormInput value={getOne?.code} />
                            
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                             <label>Service Price</label>
                            <CFormInput value={formatCurreny.format(getOne?.price)} />
                        </CCol>
                         <CCol xl={6}>
                             <label>Service Type</label>
                            <CFormInput value={getOne?.type} />
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={12}>
                            <label>Notes</label>
                            <CFormTextarea name='notes' id='notes' ></CFormTextarea>
                        </CCol>
                        
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Minimum Deposit</label>
                            <CFormInput name='deposit' id='deposit' type='number'  />
                        </CCol>
                         <CCol xl={6}>
                            <label>Attended Staff</label>
                             <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                {currentUser?.email}
                            </div>
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <br></br>
                            {canAdd?
                            <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={(e) => handleSubmit(e)}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="start"
          variant="contained"
        >
          <span>Submit</span>
        </LoadingButton>
        </Stack>:''}
                        </CCol>
                         <CCol xl={6}></CCol>
                    </CRow>
                </DocsExample>
            </CCardBody>
            <CCardBody>
                <DocsExample add='Intra-Operative Care'>
                    <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
                        <CTableHead>
                            <CTableRow>
                                <CTableHeaderCell colSpan={2}></CTableHeaderCell>
                                  <CTableHeaderCell>Notes</CTableHeaderCell>
                                 <CTableHeaderCell>Visit_ID</CTableHeaderCell>
                                  <CTableHeaderCell>Service_Name</CTableHeaderCell>
                                   <CTableHeaderCell>Service_code</CTableHeaderCell>
                                    <CTableHeaderCell>Amount</CTableHeaderCell>
                                     <CTableHeaderCell>Date_Requested</CTableHeaderCell>
                                      
                                       <CTableHeaderCell>Attended_By</CTableHeaderCell>
                                       
                                       <CTableHeaderCell>Last_Updated</CTableHeaderCell>
                            </CTableRow>
                        </CTableHead>
                        <CTableBody>
                            {data.length ===0? '': data.map((item)=>(
                            <CTableRow>
                                <CTableDataCell>
                                    <Link to={'/prescription/'} state={{id: patient.id, type: patient.patient_type, name: patient.complete_name, hospital_id: patient.hospital_id, age: patient.date_of_birth, visit_id: state?.visit_id, status: state?.status, has_insurance: patient?.has_insurance , patient_insurance_id: patient_prescription_id, patientGroup: 'Theater', ante_natal_id: null, surgery_id: item.id, immunization_id: null }}>Prescription</Link>
                                    </CTableDataCell>
                                    <CTableDataCell>
                                    <Link to={'/surgery/post/'} state={{surgery_id: item.id, id: item.patient_id, status: state?.status }} title='Post operation info'>{'Post-Operative Care'}</Link></CTableDataCell>
                                <CTableDataCell>{item?.notes}</CTableDataCell>
                                 <CTableDataCell>000{item?.visit_id}</CTableDataCell>
                                <CTableDataCell>{item?.service?.name}</CTableDataCell>
                                <CTableDataCell>{item?.service?.code}</CTableDataCell>
                                <CTableDataCell>{formatCurreny.format(item?.service?.price)}</CTableDataCell>
                                <CTableDataCell>{moment(item?.date_requested).format('lll')}</CTableDataCell>
                               
                                <CTableDataCell>{item?.user?.email}</CTableDataCell>
                               
                                <CTableDataCell>{moment(item?.updatedAt).format('lll')}</CTableDataCell>
                            </CTableRow>
                            ))}
                        </CTableBody>
                    </CTable>
                </DocsExample>
            </CCardBody>
            <CCardFooter style={{textAlign:'right'}}><Back /></CCardFooter>
        </CCard>
    )
}
export default Surgery