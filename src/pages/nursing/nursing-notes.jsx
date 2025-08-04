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


const notes = () =>{
 const [canAdd, setCanAdd] = useState(true)
   const [loading, setLoading] = useState(false);
       const [Loadnote, setNote] = useState([])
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
    if(state?.status ==='Ended'){
        setCanAdd(false)
    }
   
    if(state.Discharged === 'Discharged'){
        setOpen(false)
    }
    const notes = async e =>{
        try{
        await app.get(`/notes/${state.state}`).then(res=>{
          setNote(res.data)
        })
        }catch(err){
            showToastMessage(err, 'error')
        }
    }
    notes()
     
    }, [])

const handleSubmit = async e =>{
    try{
        const type_of_duty = document.getElementById('type_of_duty').value
        const notes = document.getElementById('notes').value
        await app.post('/notes/', {type_of_duty: type_of_duty,notes: notes, admission_id: id, patient_id: state.state, staff_id: currentUser.id }).then(res=>{
            showToastMessage('Nursing notes added succesfully', 'success')
        })
    }catch(err){
        showToastMessage(err, 'error')
    }
}
const goback = () =>{
    history.back();
}
    return(
        <CCard>
            
                <ImageUl id={state.state} />
                <CCardHeader style={{alignContent:'flex-end'}}>
                <div style={{alignItems:'flex-end'}}>
               <Chip label='Back' onClick={goback} ></Chip>
                </div>
                </CCardHeader>
            <CCardBody>
                <DocsExample>
                  <CRow>
                    <CCol xl={6}>
                        <label>Type of Duty</label>
                      <CFormTextarea  name='type_of_duty' id='type_of_duty' rows={6} ></CFormTextarea>
                    </CCol>
                    <CCol xl={6}>
                        <label>Notes</label>
                        <CFormTextarea name='notes' id='notes' rows={6} ></CFormTextarea>
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol>
                        <br></br>
                        {(open && canAdd)?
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
            <DocsExample add='List Nursing Notes'>
                <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}} >
                    <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell>VisitID</CTableHeaderCell>
                        <CTableHeaderCell>AdmissionID</CTableHeaderCell>
                        <CTableHeaderCell>Duty_Type</CTableHeaderCell>
                        <CTableHeaderCell>Notes</CTableHeaderCell>
                        <CTableHeaderCell>Attended_By</CTableHeaderCell>
                        <CTableHeaderCell>Date_created</CTableHeaderCell>
                        <CTableHeaderCell>Last_updated_Date</CTableHeaderCell>
                    </CTableRow>
                    </CTableHead>
                    <CTableBody>
                    {
                        Loadnote.length === 0?'':Loadnote.map((item)=>(
                            <CTableRow>
                                <CTableDataCell>{item.visit_id}</CTableDataCell>
                                <CTableDataCell>{item.admission_id}</CTableDataCell>
                                <CTableDataCell>{item.type_of_duty}</CTableDataCell>
                                <CTableDataCell>{item.notes}</CTableDataCell>
                                <CTableHeaderCell>{item?.user?.email}</CTableHeaderCell>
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
export default notes