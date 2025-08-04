import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Chip, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
const Previous_pregnancy = () =>{
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [canAdd, setcanAdd]= useState(false)
           const [submit, setSubmit] = useState('')
           const [title, setTitle] = useState('')
           const [disabled, setdisabled] = useState(false)
           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
        let { id } = useParams();
       useEffect(()=>{
           if(!(permissions.indexOf("VIEW_PATIENT") > -1)){
               navigate('/')
                  }
                if((id ==='0') || (id === null)){
               setSubmit('Save')
               setTitle('Add Previous Prenancy')
                }
                else{
                setSubmit('Update Record')
                setTitle('Update Previous Prenancy')
                const view = async e =>{
                    try{
                     await app.get(`/previous_pregnancy/${id}`).then(res=>{
                       setInputs(res.data)
                     }).catch(err=>{

                     })
                    }catch(err){

                    }
                }
                view()
                }
            }, [])

    const handleSubmit = async e =>{
        try{
     inputs.patient_id = state['id']
     inputs.ante_natal_id =  state['id']
     await app.post('/previous_pregnancy', inputs).then(res=>{
      showToastMessage('Transaction completed with status: ' + res.statusText, 'success')
      history.back();
     }).catch(errr=>{
  showToastMessage(err,'error')
     })
        }catch(err){
            showToastMessage(err,'error')

        }
    }
 const goback = ()=>{
    history.back();
 }
    return(
        <>
        
    
       
<CCard>
         <ImageUl id={state['id']} />
    <CCardHeader style={{backgroundColor:'aliceblue', color:'black'}}>  {title}  </CCardHeader>
   <CCardHeader><Chip label='Back' onClick={goback} ></Chip></CCardHeader>
    <CCardBody>
        <CRow>
            <CCol xl={3}>Year of previous Pregnancy</CCol>
            <CCol xl={8}><CFormInput name='year' type='date' value={inputs.year} onChange={handleChange} /></CCol>
        </CRow>
        <br />
        <CRow>
            <CCol xl={3}>Delivery Place</CCol>
            <CCol xl={8}><CFormInput name='delivery_place' value={inputs.delivery_place} onChange={handleChange} /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Maturity</CCol>
            <CCol xl={8}><CFormInput name='maturity' id='maturity' value={inputs.maturity} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
        <CCol xl={3}>Duration Of Delivery</CCol>
            <CCol xl={8}><CFormInput name='duration' value={inputs.duration} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <br></br>
            <CCol xl={3}>Delivery Type</CCol>
            <CCol xl={8}><CFormInput name='delivery_type' value={inputs.delivery_type} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Weight of Baby at Birth</CCol>
            <CCol xl={8}><CFormInput name='weight' type='number' value={inputs.weight} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Baby Sex</CCol>
            <CCol xl={8}><CFormInput name='sex' 
            value={inputs.sex} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Baby Fate</CCol>
            <CCol xl={8}><CFormInput name='fate' value={inputs.fate} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Baby Type</CCol>
            <CCol xl={8}><CFormInput name='baby_type' value={inputs.baby_type} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Puerperium</CCol>
            <CCol xl={8}><CFormInput name='puerperium' value={inputs.puerperium} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <CCol xl={3}>Date Added</CCol>
            <CCol xl={8}><CFormInput name='date_added' value={inputs.date_added} type='date' onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        
        { ((permissions.indexOf("VIEW_PATIENT")) > -1) && (state['status'] !== 'Ended')? 
                                           <Stack direction="row" spacing={1}> <LoadingButton size="small"
                                            endIcon={<SendIcon />}
                                            loading={loading}
                                            loadingPosition="end"
                                            variant="contained"
                                            disabled={disabled}
                                            onClick={handleSubmit}
                                          >
                                            <span>{submit}</span>
                                          </LoadingButton>
                                         
                                         </Stack> : '' 
                                         }
    </CCardBody>
    <CCardFooter></CCardFooter>
</CCard>
</>
    )
}
export default Previous_pregnancy