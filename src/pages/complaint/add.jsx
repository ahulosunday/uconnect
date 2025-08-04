import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCallout, CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

const Addcomplaint= () =>{
    
        const [data, setData] = useState([]);
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [canAdd, setcanAdd]= useState(false)
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

    useEffect(()=>{
        if(!(permissions.indexOf("ADD_COMPLAINT") > -1)){
            navigate('/')
               }

               if((state === null) || (state['status'] === 'Ended')){
                navigate('/')
               }
            }, [state])

   const handleSubmit = async e =>{
    try{
  inputs.complaint = document.getElementById('complain').value
  inputs.frequency = document.getElementById('frequency').value
  inputs.notes = document.getElementById('notes').value
  inputs.visit_id = state['visit_id']
  inputs.patient_id = state['id']

    await app.post('/complaint', inputs).then(res=>{
        showToastMessage('Complaint was created with status: ' + res.statusText, 'success')
        navigate('/complaint/', {state: state})
    }).catch(err=>{
        showToastMessage('Error occured ...', 'error')
    })
    }catch(err){

    }
   }





            return(
                <>
                 <ImageUl id={state['id']} />
            <CCard>
               
                <CCardHeader style={{backgroundColor:'Window', fontFamily:'cursive', fontSize:20, fontFamily:'cursive'}} >Create new complaint</CCardHeader>
                <CCardBody>
                    
                    <CRow>
                        <CCol xs={2} xl={2}>Complain</CCol>
                        <CCol xs={8} xl={8}><CFormTextarea id='complain' name='complain' rows={3}></CFormTextarea></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                        <CCol xs={2} xl={2}>How often</CCol>
                        <CCol xs={8} xl={8}>
                            <CFormSelect name='frequency' id='frequency'>
                            <option>Minutes</option>
                            <option>Hours</option>
                            <option>Days</option>
                            <option>Weeks</option>
                            <option>Months</option>
                            <option>Years</option>
                            </CFormSelect>
                        </CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    <CCol xs={2} xl={2}>Other Comment</CCol>
                    <CCol xs={8} xl={8}><CFormInput name='notes' id='notes' /></CCol>
                    </CRow>
                    { (permissions.indexOf("ADD_COMPLAINT")) > -1? 
                          <Stack direction="row" spacing={1}> <LoadingButton size="small"
                           endIcon={<SendIcon />}
                           loading={loading}
                           loadingPosition="end"
                           variant="contained"
                           onClick={handleSubmit}
                         >
                           <span>Submit</span>
                         </LoadingButton>
                        
                        </Stack> : '' 
                        }
                </CCardBody>
            </CCard>
            </>
            )
        }
        export default Addcomplaint