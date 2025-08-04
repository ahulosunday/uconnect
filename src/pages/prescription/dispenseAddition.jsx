import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCardText, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import { formatCurreny } from '../../components/formatCurrency';




const DispenseAddition =  () =>{
    const [value, setValue] = useState([]);
    const [load2Dispense, setload2Dispense] = useState([]);
    const [loadItem, setloadItem] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
const [inputs, setInputs ] = useState({
        staff_id: currentUser.id,
    })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
useEffect(()=>{
    if(!(permissions.indexOf("ADD_DISPENSE") > -1)){
        navigate('/')
    }
const dispense = async e =>{
    try{
     await app.get(`/addition/dispense/${state.id}`).then(async res=>{
        setload2Dispense(res.data)
          await app.get(`/findStoreQty/${res.data.pharmacy_id}/findStoreQty`).then(ox=>{
         setValue(ox.data.quantity_remaining)
      })
        })
    }catch(err){

    }
}
dispense()

   
}, [])
const handleSubmit = async e =>{
    try{
if(inputs.quantity_dispensed === '' || inputs.quantity_dispensed === 0)
{}
else{
    var q = document.getElementById('qt').value
    if(q ==='') {
        showToastMessage('Quantity is null', 'error')
    }else
    if(parseInt(inputs.quantity_dispensed) > parseInt(q)){
        showToastMessage('Quantity can not be more than prescribed quantity', 'error')
}
else if(parseInt(inputs.quantity_dispensed) < parseInt(q)){
        showToastMessage('Quantity can not be less than prescribed quantity', 'error')
}
else{
    inputs.id = state.id
await app.put('/dispensed/addition', inputs).then(res=>{
    showToastMessage('Transaction complete with status: ' + res.statusText, 'success')

})
window.location.reload();
}
}
    }catch(err){
showToastMessage(err, 'error')
    }
}
const handleClose = async e =>{
    try{
navigate('/prescription/', {state: state.state})
    }catch(err){

    }
}

    return(
        <CCard>

         <ImageUl id={state.state['id']} />
          <CCardText style={{color:'red'}}>Please dispene all the quantity, and if you want to return then apply for it later </CCardText>
          <CRow>
            <CCol xl={4}>
<DocsExample add='Items waiting to dispense '>
            <CRow>
                <CCol xl={12}>
                    <label>Quantity Dispense</label>
                    <CFormInput name='quantity_dispensed' min={1} type='number' onChange={handleChange} />
                </CCol>
                </CRow>
                <CRow>
                <CCol xl={12}>
                    <label>Date Dispensed</label>
                    <CFormInput type='date' name='date_dispensed' onChange={handleChange} />
                </CCol>
                 </CRow>
                <CRow>
                <CCol xl={12}>
                    <label>Dispensed By</label>
                    <CFormInput value={currentUser.email} />
                </CCol>
                 </CRow>
                <CRow>
                <CCol xl={12}>
                    <br></br>
                    <Button variant="contained" size='small'  onClick={handleSubmit}>Save</Button>
                    <Button   onClick={handleClose}>Back</Button>
                </CCol>
            </CRow>
         </DocsExample>
            </CCol>
            <CCol xl={8}>
<DocsExample add='Item History'>
    <p style={{fontSize:'30px'}}>Available Qty: {value}</p>
         <CRow>
            <CCol xl={4}>
                <label>Quantity prescribed</label>
                <CFormInput style={{fontWeight:'bold'}} value={load2Dispense?.quantity_prescribed}  id='qt'/>
            </CCol>
            <CCol xl={4}>
                <label>Start Date
                </label>
                <CFormInput value={moment(load2Dispense?.start_date).format('llll')
} />

            </CCol>
            <CCol xl={4}>
                <label>Last AttendedBy</label>
                <CFormInput value={load2Dispense?.user?.email
} />
            </CCol>
         </CRow>
         <CRow>
            <CCol xl={4}>
                <label>Date_prescribed</label>
                <CFormInput value={moment(load2Dispense.date_prescribed).format('llll')} />
            </CCol>
            <CCol xl={4}>
                <label>Drug Name</label>
                <CFormInput value={load2Dispense?.drug?.name} />

            </CCol>
            <CCol xl={4}>
                <label>Amount</label>
                <CFormInput style={{fontWeight:'bold'}} readOnly value={formatCurreny.format(load2Dispense.total_price)} />
            </CCol>
            
         </CRow>

         <CRow>
           
            <CCol xl={4}>
                <label>Drug Type</label>
                <CFormInput style={{fontWeight:'bold'}} value={load2Dispense?.drug_type} />

            </CCol>
    
            <CCol xl={4}>
                <label>Is dispensed?</label>
                <CFormInput style={{fontWeight:'bold'}} value={load2Dispense?.dispense_status
} />
            </CCol>
        
            <CCol xl={4}>
                <label>Payment status
                </label>
                <CFormInput style={{fontWeight:'bold'}} value={load2Dispense?.payment_status
} />

            </CCol>
            
         </CRow>
       
         </DocsExample>
            </CCol>
          </CRow>
         
         
        </CCard>
    )
}
export default DispenseAddition