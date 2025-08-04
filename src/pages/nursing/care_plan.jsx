import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import Menu from '@mui/material/Menu';
import { formatCurreny } from '../../components/formatCurrency';
import { AiFillBell, AiFillStar } from 'react-icons/ai';



const Care_plan = () =>{
  
     const [loading, setLoading] = useState(false);
         const [canAdd, setcanAdd] = useState(true)
           const [adm, setAdm] = React.useState([]);
         const [patient, setPatient] = useState([])
         const [data, setData] = useState([])     
          const state  = useLocation().state
         const {currentUser, permissions } = useContext(AuthContext);
         const navigate = useNavigate()
        const [value, setValue] = useState([])
        const [ovalues, setOvalues] = useState('')
        const [amount, setAmount] = useState(0)
        const [inputs, setInputs] = useState({
  
        })
      const handleChange = e =>{
          setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
      }


    useEffect(()=>{
        if(state === null || state.Discharged === 'Discharged'){
            showToastMessage('You are not allowed', 'error')
            navigate('/')
        }
        if(state?.status === 'Ended'){
            setcanAdd(false)
        }
        const admission = async e =>{
            try{
            await app.get(`/getOne/1/${state?.admission}`).then(res=>{
              setAdm(res.data)
            })
            }catch(err){
                showToastMessage(err, 'error')
            }
        }
        admission()
        const loadCare = async e =>{
            try{
                await app.get(`/care-plans/${state?.state}`).then(res=>{
              setValue(res.data)
                })

            }catch(err){
                showToastMessage(err, 'error')
            }
        }
       loadCare()
    }, [state])

 const handleSubmit = async e =>{
    try{ 
        inputs.patient_id = adm?.patient_id
        inputs.visit_id = adm?.visit_id
        inputs.admission_id = adm?.id
        inputs.evaluation = document.getElementById('evaluation').value
        inputs.scientific_principle = document.getElementById('scientific_principle').value
        inputs.nursing_objective = document.getElementById('nursing_objective').value
        inputs.nursing_action = document.getElementById('nursing_action').value
        inputs.nursing_diagnosis = document.getElementById('nursing_diagnosis').value
        inputs.staff_id = currentUser?.id
      await app.post('/care-plans/', inputs).then(res=>{
        showToastMessage('Record posted with status: ' + res.statusText, 'success')
      })
    }catch(err){
        showToastMessage(err, 'error')
    }
 }
 const goback =()=>{
    history.back();
 }
    return(
        <CCard>
            <ImageUl id={state?.state} />

            <CCardBody>
                <DocsExample add='Nursing Cares'>
                    <CRow>
                        <CCol xl={6}>
                            <label>Patient ID</label>
                            <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillBell  />
                                {adm?.patient?.hospital_id + '  ' + adm?.patient?.complete_name}
                            </div>
                        </CCol>
                         <CCol xl={6}>
                            <label>Admission ID/Visit ID</label>
                            <div style={{backgroundColor:'white', fontWeight:'bold'}}> <AiFillStar />
                                {adm?.id+ ' / ' + adm?.visit_id}
                            </div>
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Evaluations</label>
                            <CFormTextarea rows={4} name='evaluation' id='evaluation' ></CFormTextarea>
                        </CCol>
                         <CCol xl={6}>
                            <label>Scientific Principle</label>
                            <CFormTextarea name='scientific_principle' id='scientific_principle' rows={4} ></CFormTextarea>
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={6}>
                            <label>Nursing Objective</label>
                            <CFormTextarea rows={4} name='nursing_objective' id='nursing_objective' ></CFormTextarea>
                        </CCol>
                         <CCol xl={6}>
                            <label>Nursing Action</label>
                            <CFormTextarea rows={4} name='nursing_action' id='nursing_action' ></CFormTextarea>
                         </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={12}>
                            <label>Nursing Diagnosis</label>
                            <CFormTextarea rows={4} name='nursing_diagnosis' id='nursing_diagnosis' ></CFormTextarea>
                        </CCol>
                        
                    </CRow>
                    <CRow>
                        <CCol>
                            <br></br>
                              {canAdd?
                             <Stack direction="" spacing={1}> <LoadingButton size="small"
                               endIcon={<SendIcon />}
                               loading={loading}
                               loadingPosition="end"
                               variant="contained"
                               onClick={handleSubmit}
                             >
                               <span>
                              Save</span>
                             </LoadingButton>        
                           
                            
                            </Stack>
                            :''}
                        </CCol>
                    </CRow>
                </DocsExample>
            </CCardBody>
            <CCardBody>
                <DocsExample add='Lists'>
                 <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell>Patient_ID</CTableHeaderCell>
                             <CTableHeaderCell>Admission_ID</CTableHeaderCell>
                              <CTableHeaderCell>Evaluation</CTableHeaderCell>
                               <CTableHeaderCell>Scientific_Principle</CTableHeaderCell>
                                <CTableHeaderCell>Nursing_Objective</CTableHeaderCell>
                                 <CTableHeaderCell>Nursing_Action</CTableHeaderCell>
                                  <CTableHeaderCell>Nursing_Diagnosis</CTableHeaderCell>
                                   <CTableHeaderCell>Attended_By</CTableHeaderCell>
                                   <CTableHeaderCell>Created_At</CTableHeaderCell>
                                   <CTableHeaderCell>Updated_At</CTableHeaderCell>
                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {value.length ===0? '': value.map((item)=>(
                            <CTableRow>
                            <CTableDataCell>{adm?.patient?.hospital_id}</CTableDataCell>
                             <CTableDataCell>{adm?.id}</CTableDataCell>
                              <CTableDataCell>{item?.evaluation}</CTableDataCell>
                               <CTableDataCell>{item?.scientific_principle}</CTableDataCell>
                                <CTableDataCell>{item?.nursing_objective}</CTableDataCell>
                                 <CTableDataCell>{item?.nursing_action}</CTableDataCell>
                                  <CTableDataCell>{item?.nursing_diagnosis}</CTableDataCell>
                                   <CTableDataCell>{item?.user?.email}</CTableDataCell>
                                    <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                                     <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                        ))}
                    </CTableBody>
                 </CTable>
                </DocsExample>
            </CCardBody>
            <CCardFooter><Chip label='Back' onClick={goback}></Chip></CCardFooter>
        </CCard>
    )

}
export default Care_plan