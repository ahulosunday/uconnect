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
  CFormCheck,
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
import { AiFillBell, AiFillStar } from 'react-icons/ai';


const At2years = () =>{
           const [value, setValue] = useState([])
          const [loading, setLoading] = useState(false);
              const [canAdd, setCanAdd] = useState(true)
                const [visit, setVisit] = React.useState([]);
                const [data, setData] = useState([])
                
              const [patient, setPatient] = useState([])
               const state  = useLocation().state
              const {currentUser, permissions } = useContext(AuthContext);
              const navigate = useNavigate()
            const [inputs, setInputs] = useState({
             
                   })
            const [ai, astAi] = useState({})

          useEffect(()=>{
          if(state === null){
            navigate('/')
          }
          const loadOne = async e =>{
            try{
            await app.get(`/imm/viewOneByPatient/${state?.id}`).then(res=>{
              setValue(res.data)
            })
            }catch(err){
              showToastMessage(err, 'error')
            }
          }
          loadOne()

          }, [])
        const handleSubmit = async e =>{
         try{
           inputs.fullname = document.getElementById('fullname').value
           inputs.weight = document.getElementById('weight').value + 'KG'
           inputs.medications = document.getElementById('medications').value
           inputs.createdAt = document.getElementById('createdAt').value
           ai.at_fourteen_weeks = {staff: inputs}
           ai.patient_id = value?.patient_id
           await app.put('/updatedAt2years/', ai).then(res=>{
            showToastMessage('Record updated successfully', 'success')
            history.back();
           })
         }catch(err){
          showToastMessage(err, 'error')
         }
        }
        const goback = () =>{
          history.back();
        }

    return(
      <CCard>
                            <ImageUl id={state?.id} />
                         <CCardBody>
                               <DocsExample add='Immunization at 2years'>
                                <CRow>
                                  <CCol xl={6}>
                                    <label>Patient ID</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      <AiFillBell />
                                       {value?.patient?.hospital_id}
                                    </div>
                                  </CCol>
                                  <CCol xl={6}>
                                     <label><AiFillStar />Immunization number</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.immunization_number}
                                    </div>
                                  </CCol>
                                </CRow>
                                <CRow>
                                  <CCol xl={6}>
                                     <label>Mother's Name</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.mother_name}
                                    </div>
                                  </CCol>
                                  <CCol xl={2}>
                                     <label>Weight at Birth</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_birth?.staff?.weight}
                                    </div>
                                  </CCol>
                                   <CCol xl={2}>
                                     <label>Weight at 6weeks</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_six_weeks?.staff?.weight}
                                    </div>
                                  </CCol>
                                  <CCol xl={2}>
                                     <label>Weight at 10weeks</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_ten_weeks?.staff?.weight}
                                    </div>
                                  </CCol>
                                </CRow>
                                <CRow>
                                    <CCol xl={6}><label>Immunization at birth</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_birth?.staff?.medications}
                                    </div>
                                    </CCol>
                                    <CCol xl={6}><label>Date at birth</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_birth?.staff?.createdAt}
                                    </div>
                                    </CCol>
                                </CRow>
                                 <CRow>
                                    <CCol xl={6}><label>Immunization at 6weeks</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_six_weeks?.staff?.medications}
                                    </div>
                                    </CCol>
                                    <CCol xl={6}><label>Date at 6weeks</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_six_weeks?.staff?.createdAt}
                                    </div>
                                    </CCol>
                                </CRow>
                                <CRow>
                                    <CCol xl={6}><label>Immunization at 10weeks</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_ten_weeks?.staff?.medications}
                                    </div>
                                    </CCol>
                                    <CCol xl={6}><label>Date at 10weeks</label>
                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                      {value?.at_ten_weeks?.staff?.createdAt}
                                    </div>
                                    </CCol>
                                </CRow>
                                <CRow>
                                                    <CCol xl={4}><label>Immunization at 14weeks</label>
                                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                                      {value?.at_fourteen_weeks?.staff?.medications}
                                                    </div>
                                                    </CCol>
                                                    <CCol xl={4}><label>Date at 14weeks</label>
                                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                                      {value?.at_fourteen_weeks?.staff?.createdAt}
                                                    </div>
                                                    </CCol>
                                                    <CCol xl={4}><label>Weight at 14weeks</label>
                                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                                      {value?.at_fourteen_weeks?.staff?.weight}
                                                    </div>
                                                    </CCol>
                                                </CRow>
                                                <CRow>
                                                                    <CCol xl={4}><label>Immunization at 6months</label>
                                                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                                                      {value?.at_six_months?.staff?.medications}
                                                                    </div>
                                                                    </CCol>
                                                                    <CCol xl={4}><label>Date at 6months</label>
                                                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                                                      {value?.at_six_months?.staff?.createdAt}
                                                                    </div>
                                                                    </CCol>
                                                                    <CCol xl={4}><label>Weight at 6months</label>
                                                                    <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                                                      {value?.at_six_months?.staff?.weight}
                                                                    </div>
                                                                    </CCol>
                                                                </CRow>
                         <CRow>
                          <CCol xl={4}><label>Immunization at 9months</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_nine_months?.staff?.medications}
                          </div>
                          </CCol>
                          <CCol xl={4}><label>Date at 9months</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_nine_months?.staff?.createdAt}
                          </div>
                          </CCol>
                          <CCol xl={4}><label>Weight at 9months</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_nine_months?.staff?.weight}
                          </div>
                                    </CCol>
                                   </CRow>
    <CRow>
                          <CCol xl={4}><label>Immunization at 1 year</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_one_year?.staff?.medications}
                          </div>
                          </CCol>
                          <CCol xl={4}><label>Date at 1Year</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_one_year?.staff?.createdAt}
                          </div>
                          </CCol>
                          <CCol xl={4}><label>Weight at 1year</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_one_year?.staff?.weight}
                          </div>
                                    </CCol>
                                   </CRow>
  <CRow>
                          <CCol xl={4}><label>Immunization at 1.5 year</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_fifteen_months?.staff?.medications}
                          </div>
                          </CCol>
                          <CCol xl={4}><label>Date at 1.5Year</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_fifteen_months?.staff?.createdAt}
                          </div>
                          </CCol>
                          <CCol xl={4}><label>Weight at 1.5year</label>
                          <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                          {value?.at_fifteen_months?.staff?.weight}
                          </div>
                                    </CCol>
                                   </CRow>
                                <CRow>
                                  <CCol xl={6}>
                                    <label>Weight at 2 years (KG)</label>
                                    <CFormInput name='weight' type='number' id='weight' />
                                    
                                  </CCol>
                                  <CCol xl={6}>
                                    <label>Immunization Medication</label>
                                    <CFormInput name='medications' id='medications' />
                                  </CCol>
                                </CRow>
                                <CRow>
                                  <CCol xl={6}>
                                    <label>Attended Staff</label>
                                    <CFormInput name='fullname' id='fullname' />
                                  </CCol>
                                  <CCol xl={6}>
                                    <label>Date Created</label>
                                    <CFormInput type='date' name='createdAt' id='createdAt' value={moment(new Date()).format('YYYY-MM-DD')} />
                                  </CCol>
                                </CRow>
                                <CRow>
                                  <CCol xl={12}>
                                    <br></br>
                                    {value?.at_two_years ===null?
                                     value?.status === 'ONGOING'?
                                    <Stack direction="row" spacing={1}> <LoadingButton size="small"
                                                                     onClick={(e) => handleSubmit(e)
                                                                     }
                                                                     endIcon={<SendIcon />}
                                                                     loading={loading}
                                                                     loadingPosition="end"
                                                                     variant="contained"
                                                                   >
                                                                     <span>Submit</span>
                                                                   </LoadingButton>
                                                                   </Stack>:'':''}
                                    <p style={{textAlign:'right'}}>
                                      <Chip onClick={goback} label='Back'></Chip>
                                    </p>
                
                                  </CCol>
                                  
                                </CRow>
                               </DocsExample>
                         </CCardBody>
                        </CCard>
    )
}
export default At2years