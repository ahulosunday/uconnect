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
 
 const close = () =>{
       const [value, setValue] = useState([])
          const [loading, setLoading] = useState(false);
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
                setLoading(true)
            await app.get(`/imm/viewOneByPatient/${state?.id}`).then(res=>{
              setValue(res.data)
              setLoading(false)
            })
            }catch(err){
                setLoading(false)
              showToastMessage(err, 'error')
            }
          }
          loadOne()

          }, [])
          const handleSubmit = async e =>{
            try{
                setLoading(true)
                const close = document.getElementById('close').value
             await app.put('/close/',{status: close, patient_id: value.patient_id }).then(res=>{
                setLoading(false)
                showToastMessage(close + ' Successfuly', 'success')
                window.location.reload();
             })
            }catch(err){
                setLoading(false)
                showToastMessage(err, 'error')
            }
          }
          const goback = ()=>{
            history.back();
          }
    return(
    <CCard>
        <CCardBody>
                <DocsExample add='Completed/Discontinued'>
                            <CRow>
                              <CCol xl={6}>
                                <label>Patient ID</label>
                                <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                   {value?.patient?.hospital_id}
                                </div>
                              </CCol>
                              <CCol xl={6}>
                                 <label>Immunization number</label>
                                <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                  {value?.immunization_number}
                                </div>
                              </CCol>
                            </CRow>
                        
            <CRow>
                <CCol xl={6}>
                    <label>Completed/Discontinued</label>
                    <CFormSelect name='close' id='close'>
                        <option value={'COMPLETED'}>Completed</option>
                                <option value={'DISCONTINUED'}>Discontinued</option>
                    </CFormSelect>
                </CCol>
                 <CCol xl={6}>
                    <label>Date</label>
                    <CFormInput value={moment(new Date()).format('YYYY-MM-DD')} />
                </CCol>
            </CRow>
            <br></br>
            {value?.status ==='ONGOING'?
            <Stack direction="row" spacing={1}> <LoadingButton size="small"
             onClick={(e) => handleSubmit(e)}
             endIcon={<SendIcon />}
            loading={loading}
            loadingPosition="end"
                                                                 variant="contained"
                                                               >
                                                                 <span>Submit</span>
                                                               </LoadingButton>
                                                               </Stack>
 :''}
            
            </DocsExample>
            <p style={{textAlign:'right'}}><Chip label='Back' onClick={goback} ></Chip></p>
        </CCardBody>
    </CCard>
    )
 }
 export default close
 
 