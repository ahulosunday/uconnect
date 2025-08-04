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
import { AiFillBell } from 'react-icons/ai';

const Discharde = () =>{
 const [samle, setSample] = useState([])
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState(true)
         const [visit, setVisit] = React.useState([]);
          const [open , setOpen] = useState(true)
       const [regions, setRegion] = useState([])
       const [lga, setLga] = useState([])
       const [states, setstate] = useState([])
       const [dependant, setDataDependant] = useState([])
       const [country, setcountry] = useState([])
       const [patient, setPatient] = useState([])
       const [data, setData] = useState([])
       const [dataHmo, setDataHmo] = useState([])
       const [patient_insurance_id, setpatient_insurance_id] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [value, setValue] = useState([])
      const [insurance, setInsurance] = useState([])
      const [ovalues, setOvalues] = useState('')
      const [amount, setAmount] = useState(0)
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
      const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }


    useEffect(()=>{
        if(state ===null || id ===null){
            navigate('/')
        }
    if(!(permissions.indexOf("NURSE") > -1)){
        navigate('/')
    } 
    if(state.Discharged === 'Discharged'){
        setOpen(false)
    }
    if(state?.status === 'Ended'){
        setcanAdd(false)
    }
    const viewList = async e =>{
        try{
            await app.get(`/discharge/view/${state.state}`).then(res=>{
                setData(res.data)
            })

        }catch(err){
            showToastMessage(err, 'error')
        }
    }
    viewList();
     
    }, [])

const handleSubmit = async e =>{
    const comment = document.getElementById('comment').value
    const dates = document.getElementById('dates').value
    const discharge_type = document.getElementById('discharge_type').value
    const transfer_location = document.getElementById('transfer_location').value
    const conditions_of_patient = document.getElementById('conditions_of_patient').value

    await app.put('/discharged/', {comment: comment, dates: dates, id: id, staff_id: currentUser.id, discharge_type: discharge_type,transfer_location: transfer_location, conditions_of_patient: conditions_of_patient}).then(res=>{
        showToastMessage('Discharged successfuly', 'success')
    })

}
const goback=() =>{
    history.back();
}
    return(
       <CCard>
         <ImageUl id={state?.state} />
        <CCardHeader>Discharge</CCardHeader>
        <CCardHeader style={{alignContent:'flex-end'}}>
                        <div style={{alignItems:'flex-end'}}>
                        <Chip label='Back' onClick={goback} ></Chip>
                        </div>
                        </CCardHeader>
        <CCardBody>
         <CRow>
            <CCol xl={6}><AiFillBell />
                <label>Today's Date</label>
                <CFormInput type='date' name='dates' id='dates' value={moment(new Date()).format('YYYY-MM-DD')} />
            </CCol>
            <CCol xl={6}>
                <label>Discharge Comment</label>
                <CFormInput  name='comment' id='comment' />
            </CCol>
         </CRow>
         <CRow>
            <CCol xl={6}>
                <label>Discharge Type</label>
                <CFormSelect name='discharge_type' id='discharge_type' >
                    <option value={'Discharged'}>Discharged</option>
                    <option value={'Transfer'}>Transfer</option>
                    <option value={'Absconded'}>Absconded</option>
                    <option value={'Refer'}>Refer</option>
                    <option value={'Lama'}>Lama</option>
                    <option value={'Death'}>Death</option>
                </CFormSelect>
            </CCol>
            <CCol xl={6}>
                <label>Transfer Location</label>
                <CFormInput name='transfer_location' id='transfer_location' />
            </CCol>
            </CRow>
            <CRow>
            <CCol xl={12}>
                <label>Conditions of patient</label>
                <CFormTextarea  name='conditions_of_patient' id='conditions_of_patient' ></CFormTextarea>
            </CCol>
            </CRow>
         <CRow>
            <CCol xl={6}>
                <br></br>
                { (open && canAdd)?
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
            <CCol xl={6}></CCol>
         </CRow>
        
        </CCardBody>
        <DocsExample add='Discharged History'>
            <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell>Date_Discharged</CTableHeaderCell>
                        <CTableHeaderCell>Discharged_Type</CTableHeaderCell>
                        <CTableHeaderCell>VisitID</CTableHeaderCell>
                        <CTableHeaderCell>Transfered?</CTableHeaderCell>
                        <CTableHeaderCell>Patient_condition</CTableHeaderCell>
                        <CTableHeaderCell>Ward</CTableHeaderCell>
                        <CTableHeaderCell>Bed</CTableHeaderCell>
                        <CTableHeaderCell>AdmissionID</CTableHeaderCell>
                        <CTableHeaderCell>DischargedBy</CTableHeaderCell>
                        <CTableHeaderCell>Date_Created</CTableHeaderCell>
                        <CTableHeaderCell>Date_updated</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {
                        data.length===0?'': data.map((item)=>(
                    <CTableRow>
                        <CTableDataCell>{moment(data.date_discharged).format('lll')}</CTableDataCell>
                        <CTableDataCell>{item.discharge_type}</CTableDataCell>
                        <CTableDataCell>{item.visit_id}</CTableDataCell>
                        <CTableDataCell>{item.transfer_location}</CTableDataCell>
                        <CTableDataCell>{item.conditions_of_patient}</CTableDataCell>
                        <CTableDataCell>{item.ward?.name}</CTableDataCell>
                        <CTableDataCell>{item.bed?.code}</CTableDataCell>
                        <CTableDataCell>{item.admission_id}</CTableDataCell>
                        <CTableDataCell>{item.user?.email}</CTableDataCell>
                        <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                        <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                    </CTableRow>
                    ))
                }
                </CTableBody>
            </CTable>
        </DocsExample>
        <CCardFooter></CCardFooter>
       </CCard>
    )
}
export default Discharde