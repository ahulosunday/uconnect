import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';




const RefundPage =  () =>{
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
     await app.get(`/dispense/${state.id}/1/2`).then(res=>{
        setload2Dispense(res.data)
        console.log(res.data)
     })
    }catch(err){

    }
}
dispense()

   
}, [])


const handleSubmit = async e =>{
    try{
if(inputs.quantity_returned === '' || inputs.quantity_returned === 0)
    return
else{
    inputs.returned_by = currentUser.id
    inputs.id = state.id
    var q = document.getElementById('qt').value
    if(q==='') return
    if(parseInt(inputs.quantity_returned) > parseInt(q)){
        showToastMessage('Quantity can not be more than prescribed quantity', 'error')
}else{
   await app.put('/dispense/refund/', inputs).then(res=>{
    showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
})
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
        <>

         <ImageUl id={state.state['id']} />
         <CRow>
            <CCol xl={4}>
 <DocsExample add='Returned this Quantity'>
            <CRow>
                <CCol xl={12}>
                    <label>Quantity Returned</label>
                    <CFormInput name='quantity_returned' min={1} type='number' onChange={handleChange} />
                </CCol>
                </CRow>
                <CRow>
                <CCol xl={12}>
                    <label>Date Returned</label>
                    <CFormInput type='date' name='date_returned' onChange={handleChange} />
                </CCol>
                </CRow>
                <CRow>
                <CCol xl={12}>
                    <label>Reason for return</label>
                    <CFormInput type='text' name='reason_for_return'  onChange={handleChange}/>
                </CCol>
</CRow>
                <CRow>
                <CCol xl={12}>
                    <br></br>
                    <Button variant="contained" size='small'  onClick={handleSubmit}>Return</Button>
                    <Button   onClick={handleClose}>Back</Button>
                </CCol>
            </CRow>
         </DocsExample>
            </CCol>
            <CCol xl={8}>
<DocsExample add='Dispensed Quantity'>
         <CRow>
            <CCol xl={4}>
                <label>Quantity prescribed
                </label>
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
                <label>Dispensed Status</label>
                <CFormInput value={load2Dispense?.dispense_status} />
            </CCol>
            <CCol xl={4}>
                <label>Quantity Dispensed</label>
                <CFormInput value={load2Dispense?.quantity_dispensed} />
            </CCol>
            <CCol xl={4}>
                <label>Date Dispensed</label>
                <CFormInput value={load2Dispense?.date_dispensed} />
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
        
         
        </>
    )
}
export default RefundPage