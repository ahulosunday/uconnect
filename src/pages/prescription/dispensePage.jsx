import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardText, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import Back from '../../components/back';
import { AiFillCalendar, AiFillQuestionCircle } from 'react-icons/ai';




const DispensePage =  () =>{
    const [value, setValue] = useState(0);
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
     await app.get(`/dispense/${state?.id}/1/2`).then(async res=>{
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
{ return false}
else{
    var q = document.getElementById('qt').value
    if(q==='') {
        return false
    }
    if(parseInt(inputs.quantity_dispensed) > parseInt(q)){
        showToastMessage('Quantity can not be more than prescribed quantity', 'error')
}
if(parseInt(inputs.quantity_dispensed) < parseInt(q)){
showToastMessage('Quantity can not be less than prescribed quantity', 'error')
}
else{
    inputs.id = state?.id
await app.put('/dispense/', inputs).then(res=>{
    showToastMessage('Transaction complete with status: ' + res.data.msg, 'success')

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
navigate('/prescription/', {state: state?.state})
    }catch(err){

    }
}

    return(
        <CCard>

         <ImageUl id={state?.state?.id} />
         <CCardBody>
            <CCardText style={{color:'red'}}>Please dispene all the quantity, and if you want to return then apply for it later </CCardText>
         <CRow>
            <CCol xl={4}>
 <DocsExample add={'Dispense this quantity'}>
            <CRow>
                <CCol xl={12}>
                   <label>Quantity Dispense</label>{' '} <AiFillQuestionCircle />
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
            <CCol xl= {8}>
  <DocsExample add='Drug waiting to dispense'>
    <p style={{fontSize:'30px'}}>Available Qty: {value}</p>
         <CRow>
            <CCol xl={4}>
                <label>Quantity prescribed

                </label>
                <CFormInput style={{fontWeight:'bold'}} value={load2Dispense?.quantity_prescribed}  id='qt'/>
            </CCol>
            <CCol xl={4}>
                <label>Start Date
                </label>
                <CFormInput value={moment(load2Dispense?.start_date).format('lll')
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
                <label>Dosage Form</label>
                <CFormInput value={load2Dispense.dosage_form?.name} />
            </CCol>
         </CRow>

         <CRow>
            <CCol xl={4}>
                <label>Drug_Group</label>
                <CFormInput value={load2Dispense.drug_group} />
            </CCol>
            <CCol xl={4}>
                <label>Drug Type</label>
                <CFormInput value={load2Dispense?.drug_type} />

            </CCol>
            <CCol xl={4}>
                <label>Duration in days</label>
                <CFormInput value={load2Dispense?.duration} />
            </CCol>
         </CRow>

         <CRow>
            <CCol xl={4}>
                <label>Duration_unit
                </label>
                <CFormInput value={load2Dispense?.duration_unit
} />
            </CCol>
            <CCol xl={4}>
                <label>Frequency</label>
                <CFormInput value={load2Dispense?.frequency} />

            </CCol>
            <CCol xl={4}>
                <label>Inventory</label>
                <CFormInput value={load2Dispense?.inventory?.name
} />
            </CCol>
         </CRow>
         <CRow>
            <CCol xl={4}>
                <label>Remark
                </label>
                <CFormTextarea  value={load2Dispense?.notes

} ></CFormTextarea>
            </CCol>
            <CCol xl={4}>
                <label>Payment status
                </label>
                <CFormInput value={load2Dispense?.payment_status
} />

            </CCol>
            <CCol xl={4}>
                <label>Route</label>
                <CFormInput value={load2Dispense?.route_of_administration?.name
} />
            </CCol>
         </CRow>
       

         </DocsExample>
            </CCol>
         </CRow>
         
        
       
        </CCardBody>
        <CCardFooter><Back /></CCardFooter>
        </CCard>
    )
}
export default DispensePage