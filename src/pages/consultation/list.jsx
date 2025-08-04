import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import ConsultationAdd from './add';

const consultationList =  () =>{
    const [measure, setMeasure] = useState([]);
    const [loading, setLoading]= useState(false)
    const {currentUser, permissions } = useContext(AuthContext);
    const navigate = useNavigate()
    const state  = useLocation().state
    const [canAdd, setcanAdd]= useState(false)
    const [ inputs, setInputs ] = useState({
       staff_id: currentUser?.id, 
    })
const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{
        if(!(permissions.indexOf("VIEW_CONSULTATION") > -1)){
            navigate('/')
        }
        const load = e =>{
            if(permissions.indexOf("ADD_CONSULTATION") > -1){
              setcanAdd(true) 
            }
            
            }
            
            load()
          
        const measurement = async e =>{
            try{
             await app.get(`/diagnose/${state['id']}`).then(res=>{
               setMeasure(res.data)
              
               })
            }
            catch(err){

            }
        }
       measurement()
    }, [ navigate])
  const goback = ()=>{
    history.back();
  }
    return (
<CCard>
    <ImageUl id={state?.id} />
        <CCardHeader style={{backgroundColor:'aliceblue', fontFamily:'cursive', fontSize:'15px'}} ><b>Consultation List</b></CCardHeader>
        <CCardBody>
    <CRow>
        <CCol xl={4}>
   <ConsultationAdd />
        </CCol>
        <CCol xl={8}>
 <DocsExample add="Consultation List" state={state}>
          <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Consultation</CTableHeaderCell>
                <CTableHeaderCell>Notes</CTableHeaderCell>
                 <CTableHeaderCell>Certainty</CTableHeaderCell>
                <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
                
            </CTableRow>
            </CTableHead>
                  <CTableBody>
                  <Loadings loading = { loading} />
     
{
measure.length === 0? '':measure.map((item)=>{
    return(
        <CTableRow>
        <CTableDataCell>{(item.type === 'ICD10')?item.icd10_disease.diagnosis:
        item.icpc2_disease.diagnosis}</CTableDataCell>
         <CTableDataCell>{item.notes}</CTableDataCell>
         <CTableDataCell>{item.certainty}</CTableDataCell>
        <CTableDataCell>{item.user.surname}</CTableDataCell>
        <CTableDataCell>{moment(item.createdAt).format('ll')}</CTableDataCell>
        
        </CTableRow>
    )
})
}
</CTableBody>
          </CTable>
          
          </DocsExample>
        </CCol>
    </CRow>
         

        </CCardBody>
        <CCardFooter><Chip label="Back" onClick={goback}></Chip></CCardFooter>
    </CCard>
    )
}
export default consultationList

