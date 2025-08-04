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



const ImagingPage =  () =>{
   const [checked, setChecked] = useState([])
   const [result, setResult] = useState(false)
    const [value, setValue] = useState([]);
    const [loadPatient, setloadPatient] = useState([]);
    const [loadItem, setloadItem] = useState([]);
    const [testResult, setTestResult] = useState([]);
    const [visit, setVisit] = useState([]);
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
      if((permissions.indexOf("CHECK_INV_PAYMENT") > -1)){
       await app.put('/check/invest', {id: value, staff_id: currentUser.id}).then(res=>{
        showToastMessage('Checked successfully', 'success')
        navigate('/imagingpage/', {state: state})
       })
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
      }catch(err){

    }
}

const handleSample = async (value, e )=>{
  try{
    if((permissions.indexOf("TAKE_INVESTIGATION") > -1)){
    await app.put('/check/post', {id: value, staff_id: currentUser.id}).then(res=>{
      showToastMessage(res.data.msg, 'success')
    })
    navigate('/imagingpage/', {state: state})
}else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
}
const enterResult = async (value, e) =>{
  try{
    if((permissions.indexOf("WRITE_TEST_RESULT") > -1)){
     navigate('/write/result/', {state:{id: value, irt:state,edit:false, cando: true, pid: state['id']}})
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
}
const ApproveResult = async (value, e)=>{
  try{
    if((permissions.indexOf("VIEW_APPROVE_INVESTIGATION") > -1)){
      navigate('/write/result/', {state:{id: value, irt:state, edit:true, cando: false}})
    }else{
      showToastMessage('You are not allowed ...', 'error')
    }
  }catch(err){

  }
} 
const viewReult = async(value, e)=>{
  try{
  navigate('/viewresultimaging/',{state: {id: value, pid: state['id']}})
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
      
     await app.get(`/view/prescribe/${state['id']}`).then(res=>{
      setloadPatient(res.data)
      
           })
           
      
    }catch(err){
      showToastMessage(err, 'error')
    }
   }
   loadTest()     
      
           
            
    }, [ navigate, state])


    const handleVisit = async(value, e )=>{
      try{
    await app.get(`/view/prescribe/${state['id']}/${value}`).then(res=>{
      setloadItem(res.data)
      setResult(true)
      navigate('/imagingpage/', {state: state})
    })
  }catch(err){
 showToastMessage(err, 'error')
  }
  }
   
const goback =()=>{
  history.back();
}   
    return (
<CCard>
     <ImageUl id={state?.id} />
     
        <CCardBody style={{fontFamily:'cursive', fontSize:'12px'}}>
       
          
             
                {checked.status !=='Ended' && canAdd ?
          <Link to={`/imaging/add/${checked.id}`} state={state['id']} title='Add investigation'><Chip label='New Investigation'></Chip></Link>:''}

            <Chip  onClick={e=>{handleVisit(checked.id)}} label= 'Recent Result' size='small' title='View investigation result'></Chip>

            {canAdd?
          <Link title='View Diagnosis result' to={`/lab/test/diagnosis/${state['id']}`} state={checked.id}><Chip size='small' color='default' label='Diagnosis' ></Chip></Link>:''}
                 <Link to={'/investigation/history'} state={state?.id} title='Investigation History' ><Chip label='Investigation History'></Chip></Link>
             {result?
            <DocsExample add="Investigation Result">
            <CTable striped style={{fontFamily:'cursive', overflow:'auto'}}>
            <CTableHead>
            <CTableRow>
            
                <CTableHeaderCell>Date_Visited </CTableHeaderCell>
                <CTableHeaderCell>Patient</CTableHeaderCell>
                <CTableHeaderCell>Source</CTableHeaderCell>
                <CTableHeaderCell>Date_Requested</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
                <CTableHeaderCell>Result_Notes</CTableHeaderCell>
                <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                <CTableHeaderCell>Created_Date</CTableHeaderCell>
                <CTableHeaderCell>Last_updated_Date</CTableHeaderCell>
                </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
                 
                {loadItem.length ===0? '' : loadItem.map((ap)=>(
                  <CTableRow key={ap.id}>
                    
                  <CTableDataCell>
                    <Chip title='View investigation result' label= {moment(ap.visit.createdAt).format('lll')} size='small' onClick={(e)=>{viewReult(ap.id)}}></Chip>
                   </CTableDataCell>
                  
                  <CTableDataCell>{ap.patient.complete_name}</CTableDataCell>
                  <CTableDataCell>{ap.source}</CTableDataCell>
                  <CTableDataCell>{moment(ap.date_requested).format('lll')}</CTableDataCell>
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
        
          <DocsExample add='Investigation/Imaging'>
          
          <CTable striped style={{fontSize:'12px', fontFamily:'cursive'}}>
            <CTableHead>
            <CTableRow>
              
              <CTableHeaderCell colSpan={4}>Options</CTableHeaderCell>
              <CTableHeaderCell>Patient_Name</CTableHeaderCell>
                <CTableHeaderCell>Investigation_Name</CTableHeaderCell>
                <CTableHeaderCell>Imaging_Name</CTableHeaderCell>
                <CTableHeaderCell>Investigation_Type</CTableHeaderCell>
                <CTableHeaderCell>Date_Requested</CTableHeaderCell>
                <CTableHeaderCell>Payment_status</CTableHeaderCell>
                <CTableHeaderCell>Price</CTableHeaderCell>
                <CTableHeaderCell>Billed_Status</CTableHeaderCell>
                <CTableHeaderCell>Investigation_group</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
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
                      {item.payment_status ==='Pending' && item.patient_insurance_id !== 0?
                      <Chip title='Check' onClick={e=>{handleClick(item.id)}} color='default' label='Check' size='small'></Chip>:'Checked'}</CTableDataCell>

                      <CTableDataCell>
                        {(item.payment_status ==='Paid' || item.payment_status ==='Permitted') && item.status === 'Pending'?
                        <Chip title='Imaging taken'  label='Imaging taken' size='small' color='primary' onClick={e=>{handleSample(item.id)}}></Chip>:''}
                        </CTableDataCell>

                      <CTableDataCell>

                        {item.status === 'Imaging Taken' && item.payment_status ==='Paid'? 
                        <Chip title='Enter Result' label='Enter Result' size='small' onClick={e=>{enterResult(item.id)}} ></Chip>: ''}
                        
                        </CTableDataCell>
                        <CTableDataCell>

                        {item.status === 'Result Added' && item.payment_status ==='Paid' ?
                        <Chip title='Approve and Finalize Result' label='Approve and Finalize Result' size='small' onClick={e=>{ApproveResult(item.id)}} ></Chip>
                         :''}
                        </CTableDataCell>
                     <CTableDataCell>{item.patient?.complete_name}</CTableDataCell>
                    <CTableDataCell>{item.investigation?.name}</CTableDataCell>
                    <CTableDataCell>{item.imaging?.name}</CTableDataCell>
                    <CTableDataCell>{item.investigation_type}</CTableDataCell>
                    <CTableDataCell>{moment(item.date_requested).format('lll')}</CTableDataCell>
                    <CTableDataCell>{item.payment_status}</CTableDataCell>
                    <CTableDataCell>{formatCurreny.format(item.price)}</CTableDataCell>
                    <CTableDataCell>{item.billing_status}</CTableDataCell>
                    <CTableDataCell>{item.investigation_group}</CTableDataCell>
                    <CTableDataCell>{item.status}</CTableDataCell>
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
        <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
    </CCard>
    )
}
export default ImagingPage