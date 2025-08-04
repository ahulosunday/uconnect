import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
import Back from '../../components/back';



const LabPage =  () =>{
    const [value, setValue] = useState([]);
    const [result, setResult] = useState(false)
       const [checked, setChecked] = useState([])
    const [loadPatient, setloadPatient] = useState([]);
    const [loadItem, setloadItem] = useState([]);
    const [testResult, setTestResult] = useState([]);
    const [visit, setVisit] = useState([]);
    const [patients, setpatients] =useState([])
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [inputs, setInputs ] = useState({
        staff_id: currentUser.id,
    })
   
    const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick =(event) =>{
    handleCheck(event)
  }

 

const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

const handleCheck = async (value, e) =>{
    try{
      if((permissions.indexOf("CHECK_TEST_PAYMENT") > -1)){
       await app.put('/ap/view/prescribedtest/', {id: value, staff_id: currentUser.id}).then(res=>{
        showToastMessage('Checked successfully', 'success')
        navigate('/lab/', {state: state})
       })
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
      }catch(err){

    }
}

const handleSample = async (value, e )=>{
  try{
    if((permissions.indexOf("WRITE_TEST_RESULT") > -1)){
    await app.put('/ap/view/', {id: value, staff_id: currentUser.id}).then(res=>{
      showToastMessage(res.data.msg, 'success')
    })
    navigate('/lab/', {state: state})
}else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
}
const enterResult = async (value, e) =>{
  try{
    if((permissions.indexOf("WRITE_TEST_RESULT") > -1)){
     navigate('/result/', {state:{id: value, irt:state,edit:false, cando: true, pid: state['id']}})
    // navigate('/lab/', {state: state})
}else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
}
const ApproveResult = async (value, e)=>{
  try{
    if((permissions.indexOf("APPROVE_TEST_RESULT") > -1)){
      navigate('/result/', {state:{id: value, irt:state, edit:true, cando: false}})
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
} 
const viewReult = async(value, e)=>{
  try{
  navigate('/view/result/',{state: {id: value, pid: state['id']}})
  }catch(err){
    showToastMessage(err, 'error')
  }
}

useEffect(()=>{
        if( state ===null){
            navigate('/')
        }
        const load = e =>{
            if(permissions.indexOf("TEST_PRESCRIPTION") > -1){
              setcanAdd(true) 
            }
            }
            
            load()
            const loadprescriptionTest = async e =>{
                try{
               await app.get(`/test-prescription/${state['id']}`).then(res=>{
               setValue(res.data)
                
               })
                }catch(err){
                 
                }
            }
            loadprescriptionTest()

 
 const loadvisit = async e =>{
            try{
          await app.get(`/visits/visit/has/vitals/${state['id']}`).then(res=>{
            setVisit(res.data)
            setChecked(res.data[0])
          })
            }catch(err){

            }
          }
          loadvisit()
   const loadTest = async e =>{
    try{
     await app.get(`/ap/view/prescribedtest/${state['id']}`).then(res=>{
      setloadPatient(res.data)
           })
      
    }catch(err){
      showToastMessage(err, 'error')
    }
   }
   loadTest()     
    
           const loadPatient = async e =>{
          try{
         await app.get(`patient/${state?.id}`)
                  .then(res=>{
                    setpatients(res.data)
                    })
                  .catch(err=>{
                  showToastMessage('Unable to load data, reasons: Invalid user found', 'error')
                  })
          }catch(err){

          }
        }
        loadPatient();
           
            
    }, [ navigate, state])
const view = async (value, e) =>{
     await app.get(`/selectbyID/${value}`).then(res=>{
    navigate('/triage/view/patient/1', {state: {id: patients.id, type: patients.patient_type, name: patients.complete_name, hospital_id: patients.hospital_id, age: patients.date_of_birth}})
     })
}

    const handleVisit = async(value, e )=>{
      try{
    await app.get(`/test-prescription/${state['id']}/${value}`).then(res=>{
      setloadItem(res.data)
      setResult(true)
      navigate('/lab/', {state: state})
    })
  }catch(err){
 showToastMessage(err, 'error')
  }
  }
   
          
    return (
<CCard>
     <ImageUl id={state?.id} />
     
        <CCardBody style={{fontFamily:'cursive', fontSize:'12px'}}>

          { checked.status !=='Ended' && canAdd?
          <Link to={`/lab/test/${checked.id}`} state={state['id']}><Chip size='small' color='default' label='Prescribe Test'></Chip></Link>
          :''}

       <Chip  onClick={e=>{handleVisit(checked.id)}} label='Recent Test Result' size='small'></Chip>
       {canAdd?
          <Link to={`/lab/test/diagnosis/${state['id']}`} state={checked.id}><Chip size='small' color='default' label='Diagnosis'></Chip></Link>:''}
        
         <Link to={'/test/history/'} state={state?.id}><Chip label='Test History'  size='small'></Chip></Link>
         {result? 
            <DocsExample add="Resuts">
            <CTable striped style={{fontFamily:'cursive', overflow:'auto'}}>
            <CTableHead>
            <CTableRow>
            
                <CTableHeaderCell>Date_Visited </CTableHeaderCell>
                <CTableHeaderCell>Patient</CTableHeaderCell>
                <CTableHeaderCell>Date_Requested</CTableHeaderCell>
                <CTableHeaderCell>Accession_Number</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
                <CTableHeaderCell>Result_Notes</CTableHeaderCell>
                <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
                <CTableHeaderCell>Last_updated_Date</CTableHeaderCell>
                </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
                {loadItem.length ===0?'':loadItem.map((ap)=>(
                  <CTableRow key={ap.id}>
                    
                  <CTableDataCell>
                    <Chip label= {moment(ap.visit.createdAt).format('ll')} size='small' onClick={(e)=>{viewReult(ap.id)}}></Chip>
                   </CTableDataCell>
                  
                  <CTableDataCell>{ap.patient.complete_name}</CTableDataCell>
                  <CTableDataCell>{moment(ap.date_requested).format('ll')}</CTableDataCell>
                  <CTableDataCell>{ap.accession_number}</CTableDataCell>
                  <CTableDataCell>{ap.status}</CTableDataCell>
                  <CTableDataCell>{ap.result_notes}</CTableDataCell>                
                  <CTableDataCell>{ap.user.email}</CTableDataCell>
                  <CTableDataCell>{moment(ap.createdAt).format('lll')}</CTableDataCell>
                  <CTableDataCell>{moment(ap.updatedAt).format('lll')}</CTableDataCell>
                  </CTableRow>
                ))
                }

                   </CTableBody>
          </CTable>
          
          </DocsExample>
            :''}
          <DocsExample add='Test Prescription'>
          
          <CTable striped style={{fontFamily:'cursive'}}>
            <CTableHead>
            <CTableRow>
              
              <CTableHeaderCell colSpan={4}>Options</CTableHeaderCell>
              <CTableHeaderCell>Patient_Name</CTableHeaderCell>
                <CTableHeaderCell>Test_Name</CTableHeaderCell>
                <CTableHeaderCell>sample_Name</CTableHeaderCell>
                <CTableHeaderCell>Test_Type</CTableHeaderCell>
                <CTableHeaderCell>Date_Requested</CTableHeaderCell>
                <CTableHeaderCell>Payment_status</CTableHeaderCell>
                <CTableHeaderCell>Price</CTableHeaderCell>
                <CTableHeaderCell>Billed_Status</CTableHeaderCell>
                <CTableHeaderCell>Test_group</CTableHeaderCell>
                <CTableHeaderCell>Source</CTableHeaderCell>
                <CTableHeaderCell>AddedBy</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
                <CTableHeaderCell>Last_updated_Date</CTableHeaderCell>
               
                </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
                  {
                    loadPatient.length===0?'':loadPatient.map((item)=>(

                   <CTableRow key={item.id}>
                     <CTableDataCell>
                      {item.payment_status ==='Pending' && item.patient_insurance_id >=1?
                      <Chip onClick={e=>{handleClick(item.id)}} color='default' label='Check' size='small'></Chip>:'Checked'}</CTableDataCell>

                      <CTableDataCell>
                        {(item.payment_status ==='Paid' || item.payment_status ==='Permitted') && item.status === 'Pending'?
                        <Chip label='Sample Collected' size='small' color='primary' onClick={e=>{handleSample(item.id)}}></Chip>:''}
                        </CTableDataCell>

                      <CTableDataCell>

                        {item.status === 'Sample Collected' && item.payment_status ==='Paid'? 
                        <Chip label='Enter Result' size='small' onClick={e=>{enterResult(item.id)}} ></Chip>: ''}
                        
                        </CTableDataCell>
                        <CTableDataCell>

                        {item.status === 'Completed' && item.payment_status ==='Paid' && item.result_status ==='Pending'? 
                        <Chip label='Approve Result' size='small' onClick={e=>{ApproveResult(item.id)}} ></Chip>: ''}

                        </CTableDataCell>
                     <CTableDataCell>{item.patient?.complete_name}</CTableDataCell>
                    <CTableDataCell>{item.test?.name}</CTableDataCell>
                    <CTableDataCell>{item.test_sample?.name }</CTableDataCell>
                    <CTableDataCell>{item.test_type}</CTableDataCell>
                    <CTableDataCell>{moment(item.date_requested).format('ll')}</CTableDataCell>
                    <CTableDataCell>{item.payment_status}</CTableDataCell>
                    <CTableDataCell>{formatCurreny.format(item.price)}</CTableDataCell>
                    <CTableDataCell>{item.billing_status}</CTableDataCell>
                    <CTableDataCell>{item.test_group}</CTableDataCell>
                    <CTableDataCell>{item.source}</CTableDataCell>
                    <CTableDataCell>{item.user.email}</CTableDataCell>
                    <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                    <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>

                   </CTableRow>
                    ))
                  }
                   </CTableBody>
          </CTable>
          </DocsExample>
        </CCardBody>
        <CCardFooter><Back /></CCardFooter>
    </CCard>
    )
}
export default LabPage