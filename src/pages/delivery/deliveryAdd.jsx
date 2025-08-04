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


const deliveryAdd = () =>{
const [value, setValue] = useState([])
      const [loading, setLoading] = useState(false);
          const [admission, setAdmission] = useState([])
            const [visit, setVisit] = React.useState([]);
             const [open , setOpen] = useState(false)
             const [data, setData] = useState([])
          const [patient, setPatient] = useState([])
           const state  = useLocation().state
          const {currentUser, permissions } = useContext(AuthContext);
          const navigate = useNavigate()
            const [inputs, setInputs] = useState({
         
               })

               useEffect(()=>{
              if(state ===null || state?.status ==='Ended'){
                navigate('/')
                 }

          const admission = async e =>{
            try{ 
              await app.get(`/viewByOnadmission/${state?.id}`).then(res=>{
                if(res.data === null){
                  history.back();
                }else{
               setAdmission(res.data)
                }
              })

            }catch(err){
              showToastMessage(err, 'error')
            }
          }
          admission();
               }, [])

const handleSubmit = async e =>{
try{
    inputs.patient_id = state?.id
    inputs.ante_natal_id = state?.ante_natal_id
    inputs.admission_id = admission?.id
    inputs.visit_id = state?.visit_id
    inputs.condition_of_mother = document.getElementById('condition_of_mother').value
    inputs.condition_of_baby = document.getElementById('condition_of_baby').value
    inputs.mode_of_delivery = document.getElementById('mode_of_delivery').value
    inputs.date_of_delivery = document.getElementById('date_of_delivery').value
    inputs.time_surgery_ended = document.getElementById('time_surgery_ended').value
    inputs.blood_loss_quantity = document.getElementById('blood_loss_quantity').value
    inputs.apgar_one_min = document.getElementById('apgar_one_min').value
    inputs.apgar_ten_min = document.getElementById('apgar_ten_min').value
    inputs.apgar_five_min = document.getElementById('apgar_five_min').value
    inputs.birth_weight = document.getElementById('birth_weight').value
    inputs.sex = document.getElementById('sex').value
    inputs.vitaminA_IU = document.getElementById('vitaminA_IU').value
    inputs.nature_of_liquor = document.getElementById('nature_of_liquor').value
    inputs.nevirapine = document.getElementById('nevirapine').value
    inputs.bcg = document.getElementById('bcg').value
    inputs.opvo = document.getElementById('opvo').value
    inputs.duration = document.getElementById('duration').value
    inputs.hbv = document.getElementById('hbv').value
    inputs.comments = document.getElementById('comments').value
    inputs.baby_immunization_date = document.getElementById('baby_immunization_date').value
    inputs.staff_id = currentUser?.id
    await app.post('/delivery/', inputs).then(res=>{
      showToastMessage('Delivery record posted with status: ' + res.statusText, 'success')
      history.back();
    })

}catch(err){
  showToastMessage(err, 'error')
}
}
const goback=()=>{
  history.back();
}

    return(
        <CCard>
          <ImageUl id={state?.id} />
            <CCardHeader>
             <Chip label='Back' onClick={goback} />
            </CCardHeader>
            <CCardBody>
                <DocsExample add='Add New Record'>
                  <Loadings loading = { loading} />
               <CRow>
                <CCol xl={6}>
                  <CFormInput label='Hospital ID' style={{fontWeight:'bold'}} value={state?.hospital_id} /></CCol>
                 <CCol xl={6}>
                  <CFormInput label='VisitID/AdmissionID' style={{fontWeight:'bold'}} value={state?.visit_id +'/'+ admission?.id} />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="Mother's Condition" name='condition_of_mother' id='condition_of_mother' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Baby's Condition" name='condition_of_baby' id='condition_of_baby' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="Mode of Delivery" name='mode_of_delivery' id='mode_of_delivery' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Date of Delivery" name='date_of_delivery' id='date_of_delivery' type='datetime-local' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="time surgery ended" name='time_surgery_ended' id='time_surgery_ended' type='datetime-local' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Blood quantity lose" name='blood_loss_quantity' id='blood_loss_quantity' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="Apgar_one_min" name='apgar_one_min' id='apgar_one_min' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Apgar_five_min" name='apgar_five_min' id='apgar_five_min' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="Apgar_ten_min" name='apgar_ten_min' id='apgar_ten_min' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Birth_weight" name='birth_weight' id='birth_weight' type='number' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormSelect name='sex' id='sex' label="sex">
                    <option value={'Male'}>Male</option>
                    <option value={'Female'}>Female</option>
                    <option value={'Other'}>Other</option>
                  </CFormSelect>
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Vitamin A_IU" name='vitaminA_IU' id='vitaminA_IU' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="Nature_of_liquor" name='nature_of_liquor' id='nature_of_liquor' />

                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Nevirapine" name='nevirapine' id='nevirapine' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="BCG" name='bcg' id='bcg' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="opvo" name='opvo' id='opvo' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="hbv" name='hbv' id='hbv' />
                </CCol>
                 <CCol xl={6}>
                  <CFormInput label="Duration" name='duration' id='duration' />
                 </CCol>
               </CRow>
               <CRow>
                <CCol xl={6}>
                  <CFormInput label="Baby_immunization_Date" name='baby_immunization_date' id='baby_immunization_date' type='date' />
                </CCol>
                 <CCol xl={6}>
              <CFormInput label="Comments" name='comments' id='comments' />
                 </CCol>
               </CRow>
               <br></br>
               <Stack direction="" spacing={1}> <LoadingButton size="small"
                                      endIcon={<SendIcon />}
                                      loading={loading}
                                      loadingPosition="end"
                                      variant="contained"
                                      onClick={handleSubmit}
                                    >
                                      <span>
                                        Submit</span>
                                    </LoadingButton> 
                                   </Stack>
                </DocsExample>
            </CCardBody>
            <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
        </CCard>
    )
}
export default deliveryAdd