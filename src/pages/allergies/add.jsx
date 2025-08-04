import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Chip, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCallout, CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

const AddAllergies= () =>{
    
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
        if(!(permissions.indexOf("ADD_ALLERGY") > -1)){
            navigate('/')
               }

               if((state === null) || (state['status'] === 'Ended')){
                navigate('/')
               }

               const viewone = async e =>{
                try{
                if(id ==='0'){
                 setTitle('Create Allergies')
                 setSubmit('Save')
                }else{
                    setTitle('Edit Allergies')
                    setSubmit('Update')
                    await app.get(`/allergies/one/${id}`).then(res=>{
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
        
  inputs.notes = document.getElementById('notes').value
    inputs.patient_id = state['id']
      inputs.allergen = document.getElementById('allergen').value
       inputs.comment= document.getElementById('comment').value
       inputs.visit_id = state['visit_id']
       if(id === '0'){
    await app.post('/allergies', inputs).then(res=>{
        showToastMessage('Allergies was created with status: ' + res.statusText, 'success')
        navigate('/allerges/', {state: state})
    }).catch(err=>{
        showToastMessage('Error occured ...', 'error')
    })
}else{
    inputs.id = id
    await app.put('/allergies/', inputs).then(ress=>{
      showToastMessage('Updation complete with status: ' + ress.statusText, 'success')
      navigate('/allerges/', {state: state})
    }).catch(errr=>{})
}
    }catch(err){

    }
   }

  const goback =()=>{
    history.back();
  }



            return(
                <>
              <ImageUl id={state['id']} />  
            <CCard>
               
                <CCardHeader style={{backgroundColor:'Window', fontFamily:'cursive', fontSize:20}} >{title}</CCardHeader>
                <CCardBody>
                    
                    <CRow>
                        <CCol xs={2} xl={2}>Allergy Type</CCol>
                        <CCol xs={8} xl={8}><CFormSelect id='notes' value={inputs.notes} name='notes' onChange={handleChange}>
                         <option>Food Allergies</option> 
                         <option>Drug Allergies</option> 
                         <option>Insect Sting Allergies</option>   
                         <option>Latex Allergies</option> 
                         <option>Envirnmental Allergies</option>  
                         <option>Respiratory Allergies</option>
                         <option>Skin Allergies</option>  
                         <option>Animal Allergies</option>     
                     </CFormSelect></CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                        <CCol xs={2} xl={2}>Allergen</CCol>
                        <CCol xs={8} xl={8}>
                            <CFormInput name='allergen' value={inputs.allergen} id='allergen' onChange={handleChange} />
                        </CCol>
                    </CRow>
                    <br></br>
                    <CRow>
                    <CCol xs={2} xl={2}>Reaction</CCol>
                    <CCol xs={8} xl={8}><CFormInput name='comment' value={inputs.comment} id='comment' onChange={handleChange} /></CCol>
                    </CRow>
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
                </CCardBody>
                <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
            </CCard>
            </>
            )
        }
        export default AddAllergies