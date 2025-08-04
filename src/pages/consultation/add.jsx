import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableFoot, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import CircularProgress from '@mui/material/CircularProgress';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
import { BsLock, BsLockFill, BsSearch } from 'react-icons/bs';
import Select from 'react-select';

function sleep(duration) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, duration);
    });
  }
  
const ConsultationAdd = ()=>{
           
             const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [disabled, setdisabled] = useState(true)
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
             const [options, setOptions] = React.useState([]);
           const [open , setOpen] = useState(false)
           const [value, setValue] = useState(0)
           const [filter, setFilter] = useState('A')
           const [Id, setId] = useState(0)
           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
     const change = e =>{
        var a = document.getElementById('values').value
        if(a === ''){
           showToastMessage('Select consultation', 'error')
          return false
        }
        setFilter(a)
        }
        const changes = async e=>{
            var a = document.getElementById('values').value
            if(a === ''){
               showToastMessage('Select consultation', 'error')
              return false
            }
            a = a.split(' ')[0]
            await app.get(`/icd10_disease/${a}/name/filter/`).then(res=>{
              if(res.data !== null){
                setValue(res.data.code + ' ['+ res.data.class_code + ']')
                setId(res.data.id)
                }
                else{
                  
                  showToastMessage('No data found', 'error')
                  return false
                }  
             
              })
        }
           
     
useEffect(()=>{
    if(!(permissions.indexOf("ADD_CONSULTATION") > -1)){
        navigate('/')
    }
  if(state['status'] ==='Ended'){
    setdisabled(false)
  }
    const icd10_disease = async e =>{
        try{
      await app.get(`/icd10_disease/all/${filter}`).then(res=>{
        setData(res.data)
      }).catch(rr=>{})
        }catch(err){}
    }
    icd10_disease()

   
},[filter])

const handleSubmit = async e =>{
try{
const certainty = document.getElementById('certainty').value
const comment = document.getElementById('comment').value
if(certainty ==='' || comment =='' || Id === 0 ){
  showToastMessage('Fill the form correctly ...', 'error')
  return false
}
await app.post('/diagnose/',{diagnosis_id:Id, 
  certainty: certainty, 
  notes: comment, 
  type: 'ICD10',
  visit_id: state['visit_id'],
   staff_id:inputs.staff_id,
    patient_id: state?.id 
  })
.then(res=>{
  navigate('/consultation/', {state:state})
    showToastMessage('Successful', 'success')
})
}catch(err){
showToastMessage(err, 'error')
}
window.location.reload();
}

return(
              
           
                <DocsExample add="Consultating Room">
                    <Typography style={{backgroundColor:'white'}}>
                    <CRow>
                        <CCol xl={12}>
            <label><BsSearch />Search</label>
            <CFormInput type="text" list="datalist" id='values' onBlur={changes} onChange={change} />
            <datalist id="datalist">
            {
            data.map((item)=>(
            <option value={item.id + ' ' + item.diagnosis} />
            ))
            }
            </datalist>            
            </CCol>
            </CRow>
            <CRow>
           <CCol xl={12}>
           <label><BsLockFill />Code</label>
          <CFormInput required id="value" value={value} />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={12}>
                            <label>Certainty</label>
                            <CFormInput name='certainty' id='certainty'  />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={12}>
                         <label>Remark</label>
                         <CFormTextarea  name='comment' id='comment'  rows={4}></CFormTextarea>
                        </CCol>
                        
                    </CRow>
                    
                    <CRow>
                        <CCol xl={12}>
                            <br></br>
                            {disabled?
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
                    :''}
                        </CCol>
                    </CRow>
                    </Typography>
                </DocsExample>
                

    )
}
export default ConsultationAdd