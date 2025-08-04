import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardSubtitle, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment'
import { BsPencil } from 'react-icons/bs';
import { AiFillBell, AiFillCreditCard } from 'react-icons/ai';


const RequestResponse = ()=>{
 const [inv, setInv] =useState([])
        const [drug, setDrug] = useState([])
        const [lookups, setLookups] = useState([])
        const [user_id, setUser_id] = useState('')
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [canAdd, setcanAdd]= useState(false)
        
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id, 
        })

   useEffect(()=>{
      
    if(state === null){
        navigate('/')
    }
   
    const view = async e =>{
        try{
        await app.get(`/request/${state?.id}`).then(res=>{
       setLookups(res.data)
      
        })
        }catch(err){

        }
    }
    view();

   }, [])
  const handleSubmit = async e =>{
     try{
      inputs.id = lookups.id
      inputs.status = document.getElementById('status').value
      inputs.date_processed = moment(new Date()).format('YYYY-MM-DD')
      inputs.processed_by= currentUser?.id
     await app.put('/request/update', inputs).then(res=>{
        showToastMessage(inputs.status + ' Successfully', 'success')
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
            <CCardHeader>Requested Item</CCardHeader>
        <CCardBody>
            <DocsExample>
                <CRow>
                    <CCol xl={6}>
                        <AiFillBell />
                     <CFormInput value={moment(lookups?.createdAt).format('lll')} label='Date Requested' />
                    </CCol>
                     <CCol xl={6}>
                        <AiFillCreditCard />
                        <CFormInput value={lookups?.drug?.name} label='Drug Requested' />
                    </CCol>
                </CRow>
                 <CRow>
                    <CCol xl={6}>
                   <CFormInput value={lookups?.quantity} label='Quantity Requested' />
                    </CCol>
                     <CCol xl={6}>
                        <CFormInput value={lookups?.user?.email} label=' Requested By' />
                    </CCol>
                </CRow>
                 <CRow>
                    <CCol xl={6}>
                       <CFormInput value={lookups?.inventory?.name} label='Inventory' />
                    </CCol>
                    <CCol xl={6}>
                     <CFormInput value={lookups?.inventory_item?.quantity_remaining}
                     label='Availabe Quantity' />
                    </CCol>
                     
                </CRow>
                 <CRow>
                    <CCol xl={6}>
                        <CFormSelect defaultValue={lookups.status} label='Requested Status' name='status'  id='status'>
                            <option value={'Pending'}>Pending</option>
                            <option value={'Granted'}>Granted</option>
                            <option value={'Declined'}>Declined</option>
                        </CFormSelect>
                    </CCol>
                     <CCol xl={6}>
                        <br></br>
                        
            <Stack direction="" spacing={1}> 
                    
                    <LoadingButton size="small"
                       endIcon={<SendIcon />}
                       loading={loading}
                       loadingPosition="end"
                       variant="contained"
                       onClick={handleSubmit}
                     >
                       <span>
                        {state !== null? 'Submit':'Update'}</span>
                     </LoadingButton>
            </Stack>
                    </CCol>
                </CRow>
            
            </DocsExample>
        </CCardBody>
        <CCardFooter><Chip label='Back' onClick={goback}></Chip></CCardFooter>
        </CCard>
    )
}
export default RequestResponse