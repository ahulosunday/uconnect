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
import { CCallout, CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
import Back from '../../components/back';

const AddPhysical_exam = () =>{
    
        const [data, setData] = useState([]);
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [title, setTitle]= useState('')
        const [submit, setSubmit] = useState('')
        const [canAdd, setcanAdd]= useState(false)
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

         let { id } = useParams();
        const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        }
    useEffect(()=>{
        if(!(permissions.indexOf("ADD_PHYSICAL_EXAM") > -1)){
            navigate('/')
               }

               if((state === null) || (state['status']=== 'Ended')){
                navigate('/')
               }

               const viewone = async e =>{
                try{
                if(id ==='0'){
                 setTitle('Create Physical Examination')
                 setSubmit('Save')
                }else{
                    setTitle('Edit Physical Examination')
                    setSubmit('Update')
                    await app.get(`/physical-examination/one/${id}`).then(res=>{
                        setInputs(res.data)
                    }).catch(err=>{
                        showToastMessage(err, 'error')
                    })
                }
                    
                
                
                }catch(err){

                }
               }
               viewone()
            }, [state, id])

   const handleSubmit = async e =>{
    try{
        
    inputs.patient_id = state['id']
    inputs.visit_id = state['visit_id']
       if(id === '0'){
    
    await app.post('/physical-examination', inputs).then(res=>{
        showToastMessage('Record was created with status: ' + res.statusText, 'success')
        navigate('/physical/', {state: state})
    }).catch(err=>{
        showToastMessage('Error occured ...', 'error')
    })
}else{
    inputs.id = id
    await app.put('/physical-examination/', inputs).then(ress=>{
      showToastMessage('Updation complete with status: ' + ress.statusText, 'success')
      navigate('/physical/', {state: state})
    }).catch(errr=>{})
}
    }catch(err){

    }
   }





            return(
                <>
                <CCard>
               <ImageUl id={state?.id} />
               
                <CCardHeader style={{backgroundColor:'Window', fontFamily:'cursive', fontSize:20}} >{title}</CCardHeader>
                <CCardBody xl={8} xs={8}>
                    
                    <CRow>
                        
                        <CCol xl={2}>Physical Appearance</CCol>
                        <CCol xl={10}><CFormInput id='appearance' value={inputs.appearance} name='appearance' onChange={handleChange} />
                      </CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    
                        <CCol  xl={2}>H.E.E.N.T</CCol>
                        <CCol  xl={10}>
                            <CFormInput name='heent' value={inputs.heent} id='heent' onChange={handleChange} />
                        </CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                   
                    <CCol xl={2}>Cardiavascular</CCol>
                    <CCol  xl={10}><CFormInput name='cardiavascular' value={inputs.cardiavascular} id='cardiavascular' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                   
                    <CCol  xl={2}>Respiratory</CCol>
                    <CCol  xl={10}><CFormInput name='respiration' value={inputs.respiration} id='respiration' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    
                    <CCol xl={2}>Gestrointestinal</CCol>
                    <CCol  xl={10}><CFormInput name='gestrointestinal' value={inputs.gestrointestinal} id='gestrointestinal' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                   
                    <CCol xl={2}>Gynecology</CCol>
                    <CCol xl={10}><CFormInput name='gynecology' value={inputs.gynecology} id='gynecology' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    
                    <CCol xl={2}>Musculoskeleton</CCol>
                    <CCol xl={10}><CFormInput name='musculoskeleton' value={inputs.musculoskeleton} id='musculoskeleton' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    
                    <CCol xl={2}>Neurological</CCol>
                    <CCol xs={10} xl={6}><CFormInput name='neurological' value={inputs.neurological} id='neurological' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    
                    <CCol xl={2}>skin</CCol>
                    <CCol xl={10}><CFormInput name='skin' value={inputs.skin} id='skin' onChange={handleChange} /></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    <CCol xl={2} ></CCol>
                    <CCol xl={10} >
                    { (permissions.indexOf("ADD_ALLERGY")) > -1? 
                          <Stack direction="row" spacing={1}> <LoadingButton size="small"
                           endIcon={<SendIcon />}
                           loading={loading}
                           loadingPosition="end"
                           variant="contained"
                           onClick={handleSubmit}
                         >
                           <span>{submit}</span>
                         </LoadingButton>
                        
                        </Stack> : '' 
                        }
                    </CCol>
                    </CRow>
                    
                </CCardBody>
                <CCardFooter><Back /></CCardFooter>
            </CCard>
            </>
            )
        }
        export default AddPhysical_exam