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
import { BsEnvelope } from 'react-icons/bs';

const Admission = () =>{
       const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState(true)
       const [bedward, setBedward] = useState([])
       const [bed, setBed] = useState([])
       const [visit, setVisit] = React.useState([]);
       const [wardAmount, setWardAmount] = useState([])
       const [open , setOpen] = useState(false)
       const [patient, setPatient] = useState([])
       const [service_id, setService_id] = useState(0)
       const [dataHmo, setDataHmo] = useState([])
       const [patient_insurance_id, setpatient_insurance_id] = useState(0)
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
       const [filter, setFilter] = useState('p')
       const [value, setValue] = useState('')
  
       let {id } = useParams()
       const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

   useEffect(()=>{
    if(state ===null || id ===null){
        navigate('/')
    }
  if(state?.status === 'Ended'){
    setcanAdd(false)
  }
  const bedward = async e =>{
    try{
        await app.get('/bedward').then(res=>{
            setBedward(res.data)
        })

    }catch(err){
        showToastMessage(err, 'error')
    }
}
bedward()
const loadPatient = async e =>{
    try{
     await app.get(`/patient/${state?.id}`).then(async res=>{
        setPatient(res.data)
        setValue('Cash')
        if(res.data.has_insurance === 1){
          await app.get(`/patient-insurance/1/${state?.id}`).then(re=>{
            setpatient_insurance_id(re.data.id)
            setDataHmo(re.data.hmo)
            if(re.data.hmo.name ==='Retainership')
                setValue('Retainership')
           else if(re.data.hmo.name ==='Private')
                setValue('Private')
            else{
                setValue('NHIS')
            }

          })
        }
     })
    }catch(err){
        showToastMessage(err, 'error')
    }
}
loadPatient()
},[])

const loadBed = async e =>{
    try{
        const ward_id = document.getElementById('ward_id').value//e.target.value
        if(ward_id === undefined){

        }
        else{
            await app.get(`/view/bed/${ward_id}`).then(res=>{
              setBed(res.data)
            })

            await app.get(`/bedward/${ward_id}`).then(async re=>{
                setService_id(re.data.service_id)
                await app.get(`/service/${re.data.service_id}`).then(se=>{
                    setWardAmount(se.data)
                })
                
            })
        }
   
    }catch(err){
        showToastMessage(err, 'error')
    }
}
const goback = ()=>{
    history.back()
}
const handleSubmit = async e =>{
    try{

    inputs.patient_id = state?.id
    inputs.visit_id = id
    inputs.ante_natal_id = state?.ante_natal_id ===null? null: state?.ante_natal_id
    inputs.source = state?.patientGroup ===null? null: state?.patientGroup
    inputs.patient_insurance_id = patient_insurance_id
    inputs.ward_id = document.getElementById('ward_id').value
    inputs.bed_id = document.getElementById('bed_id').value
    inputs.admitted_by = currentUser.id
    inputs.discharge_status = document.getElementById('discharge_status').value
    inputs.comment = document.getElementById('comment').value
    inputs.date_admitted = document.getElementById('date_admitted').value
    inputs.service_id = service_id
    inputs.type = value
    await app.post('/post/prescribed/service', inputs).then(res=>{
        showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
        history.back();
    })

    }catch(err){
        showToastMessage(err, 'error')
    }
}

    return(
        <CCard>

            <CCardHeader>
                <ImageUl id={state?.id} />
            </CCardHeader>
<CCardBody>
    <DocsExample add='Admit patient'>
<CRow>
    <CCol xl={6}>
        <AiFillBell /><label>Wards</label>
       
            <CFormSelect name='ward_id' value={inputs.ward_id} id='ward_id' onBlur={loadBed}>
                <option disabled>--select--</option>
                            {
                               bedward.map((item)=>(
                               <option value={item.id}>{item.name} - {item.occupant_type}</option> 
                             ))
                            }
                           </CFormSelect>
    </CCol>
    <CCol xl={6}>
        <AiFillStar /><label>Bed Space</label>
        <CFormSelect name='bed_id' id='bed_id' value={inputs.bed_id}>
            <option disabled>--select--</option>
            {
                bed.map((op)=>(
                    <option value={op.id}>{op.code}-{op.bed_type}</option>
                ))
            }
        </CFormSelect>

    </CCol>
</CRow>
<CRow>
    <CCol xl={6}>
        <label>Bed Fees</label>
        <CFormInput name='amount'style={{fontWeight:'bold'}} id='amount' value={formatCurreny.format(wardAmount.price)} />
    </CCol>
    <CCol xl={6}>
        <label>Category</label>
        <CFormInput name='category' id='category' value={wardAmount.type} />
    </CCol>
</CRow>
<CRow>
    <CCol xl={6}>
        <label>Date Admitted</label>
        <CFormInput type='date' name='date_admitted' id='date_admitted' value={moment(inputs.date_admitted).format('YYYY-MM-DD')} />
    </CCol>
    <CCol xl={6}>
        <label>Status</label>
        <CFormSelect name='discharge_status' id='discharge_status' value={inputs.discharge_status} >
            <option value={'On Admission'}>On Admission</option>
            <option value={'Discharged'}>Discharged</option>
        </CFormSelect>
    </CCol>
</CRow>
<CRow>
    <CCol xl={12}>
        <label>Comment</label>
        <CFormTextarea name='comment' id='comment' value={inputs.comment} ></CFormTextarea>
    </CCol>
    
</CRow>

<CRow>
    <CCol>
        <br></br>
        {canAdd ?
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
<CCardFooter><Link onClick={goback}>Back</Link></CCardFooter>
        </CCard>
    )
} 
export default Admission