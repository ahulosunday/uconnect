import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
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
import { formatCurreny } from '../../components/formatCurrency';
import IconButton from '@mui/material/IconButton';

export default function Auth(){

    const [value, setValue] = useState([]);
    const [patient, setPatient] = useState([]);
    const [Item, setItem] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [inputs, setInputs ] = useState({
        staff_id: currentUser.id,
    })

    let { id } = useParams()

    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
        
    }
useEffect(()=>{
if(state ===null){
    navigate('/')
}
if(!(permissions.indexOf("NHIS_PAGE") > -1)){
    navigate('/')
}


}, [])

const handleSubmit = async e =>{
 try{
 if(inputs.auth_code ===''){
    showToastMessage('Authorisation cade can not empty', 'error')
 }
 else if(inputs.date_nhis_drug_processed === ''){
    showToastMessage('Date processed can not be empty', 'error')
 }
 else{
    inputs.id = id

    await app.put('/filter/nhisAutharisation/', inputs).then(res=>{
        showToastMessage('Authorisation code submitted with status: ' + res.statusText, 'success')
        navigate('/nhis/homepage/', {state:state})
    })
 }
 }catch(err){

 }
}
const goback = e=>{
    navigate('/nhis/homepage/', {state:state})
}

    return(
        <>
        <ImageUl id={state.id} />
        <DocsExample add='Authentication Page'>
         <CRow>
            <CCol xl={6}>
                <label>Auth_code</label>
                <CFormInput name='auth_code' onChange={handleChange} />
            </CCol>
            <CCol xl={6}>
                <label>Date_processed</label>
                <CFormInput name='date_nhis_drug_processed' type='date' onChange={handleChange} />
            </CCol>
         </CRow>
         <CRow>
            <CCol xl={12}>
                <br></br>
            <Stack direction="row" spacing={1}> <LoadingButton size="small"
          onClick={(e) => handleSubmit(e)
          }
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          <span>Submit</span>
        </LoadingButton>
        <Button onClick={goback}>Cancel</Button>
        </Stack>
            </CCol>
         </CRow>
        </DocsExample>
        </>
    )

}