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
import { AiFillBell, AiFillCustomerService, AiFillStar } from 'react-icons/ai';
import Back from '../../components/back';

const Postoperation = () =>{
 const [value, setValue] = useState([])
      const [loading, setLoading] = useState(false);
          const [canAdd, setcanAdd] = useState([])
            const [surgery, setSurgery] = React.useState([]);
             const [open , setOpen] = useState(true)
             const [data, setData] = useState([])
             const [patient_type, setPatient_type] = useState('Cash')
            const [service_id, setservice_id]=useState([])
            const [getOne, setGetOne] = useState([])
          const [patient_prescription_id, setpatient_prescription_id] =useState(null)
          const [patient, setPatient] = useState([])
           const state  = useLocation().state
          const {currentUser, permissions } = useContext(AuthContext);
          const navigate = useNavigate()
            const [inputs, setInputs] = useState({
         
               })
         useEffect(()=>{
          if(state === null){
            navigate('/')
          }
          if(state?.status === 'Ended'){
            setOpen(false)
          }
          
           const viewOne = async e =>{
            try{
              await app.get(`/surgery/one/${state?.surgery_id}`).then(res=>{
               setSurgery(res.data)
              })
            }catch(err){
                showToastMessage(err, 'error')
            }
           }
           viewOne()
           const loadOne = async e =>{
            try{
              await app.get(`/surgery_procedure/${state?.id}`).then(res=>{
              setData(res.data)
              })

            }catch(err){
              showToastMessage(err, 'error')
            }
           }
           loadOne()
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
         }, [])

const handleSubmit = async e =>{
  try{
    inputs.patient_id = surgery.patient_id
    inputs.visit_id = surgery.visit_id
    inputs.surgery_id = surgery.id
    inputs.procedure = document.getElementById('procedure').value
    inputs.findings = document.getElementById('findings').value
    inputs.post_operation_order = document.getElementById('post_operation_order').value
    inputs.staff_id = currentUser.id
    await app.post('/surgery_procedure/', inputs).then(res=>{
      showToastMessage('Transaction posted ', 'success')
      window.location.reload();
    })
  }catch(err){
    showToastMessage(err, 'error')
  }

}

    return(
        <CCard>
          <ImageUl id={state?.id} />
     <CCardBody>
      <DocsExample add='Post-Operative Care'>
        <CRow>
          <CCol xl={6}>
            <label>Patient ID</label>
            
            <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillBell /> 
            {surgery?.patient?.hospital_id} {surgery?.patient?.complete_name}
            </div>
          </CCol>
          <CCol xl={6}>
            <label>Visit_ID/Surgery_ID</label>
             <div style={{backgroundColor:'white', fontWeight:'bold'}}>
              <AiFillStar />
            {surgery?.visit_id} /{surgery?.id}
            </div>
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={6}>
            <label>Procedures</label>
            <CFormTextarea rows={5} name='procedure' id='procedure' ></CFormTextarea>
          </CCol>
          <CCol xl={6}>
            <label>Findings</label>
            <CFormTextarea rows={5} name='findings' id='findings' ></CFormTextarea>
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={12}>
            <label>Post operation order</label>
            <CFormTextarea rows={5} name='post_operation_order' id='post_operation_order' ></CFormTextarea>
          </CCol>
          
        </CRow>
        <CRow>
          <CCol xl={6}>
            <label>Attended Staff</label>
            <div style={{backgroundColor:'white', fontWeight:'bold'}}>
            {currentUser?.surname} {currentUser?.othername}
            </div>
          </CCol>
          <CCol xl={6}>
            <label>Date</label>
            <div style={{backgroundColor:'white', fontWeight:'bold'}}>
            {moment(new Date()).format('llll')} </div>
          </CCol>
        </CRow>
        <CRow>
          <CCol xl={12}>
            <br></br>
            { open ?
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
                    <p style={{textAlign:'right'}}>
                      <Back />
                    </p>
          </CCol>
         
        </CRow>
        <CRow>
          <CCol xl={6}></CCol>
          <CCol xl={6}></CCol>
        </CRow>
      </DocsExample>
      <DocsExample add='Post-Operative Care'>
          <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                 <CTableHeaderCell>Surgery_ID</CTableHeaderCell>
                <CTableHeaderCell>Service</CTableHeaderCell>
                <CTableHeaderCell>Procedure</CTableHeaderCell>
                <CTableHeaderCell>Findings</CTableHeaderCell>
                <CTableHeaderCell>Visit_ID</CTableHeaderCell>
                <CTableHeaderCell>Post_operation_order</CTableHeaderCell>
                <CTableHeaderCell>Attended_By</CTableHeaderCell>
                <CTableHeaderCell>Date_Created</CTableHeaderCell>
                <CTableHeaderCell>Date_Updated</CTableHeaderCell>
               </CTableRow>
            </CTableHead>
            <CTableBody>
              { data.length ===0?'': data.map((item)=>(
              <CTableRow key={item?.id}>
                <CTableDataCell>{item?.patient?.hospital_id}</CTableDataCell>
                <CTableDataCell>{item?.surgery_id}</CTableDataCell>
                <CTableDataCell>{surgery?.service?.name}</CTableDataCell>
                <CTableDataCell>{item?.procedure}</CTableDataCell>
                <CTableDataCell>{item?.findings}</CTableDataCell>
               
                <CTableDataCell>{item?.visit_id}</CTableDataCell>
                <CTableDataCell>{item?.post_operation_order}</CTableDataCell>
                <CTableDataCell>{item?.user.email}</CTableDataCell>
                <CTableDataCell>{moment(item?.createdAt).format('llll')}</CTableDataCell>
                <CTableDataCell>{moment(item?.updatedAt).format('llll')}</CTableDataCell>
              </CTableRow>
              ))}
            </CTableBody>
          </CTable>
      </DocsExample>
     </CCardBody>
        </CCard>
    )
}
export default Postoperation