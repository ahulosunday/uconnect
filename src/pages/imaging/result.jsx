import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, CircularProgress, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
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
import { AiFillBell, AiFillSmile, AiFillStar } from 'react-icons/ai';

const Result = ()=>{
    const [sample, setSample] = useState([])
    const [loading, setLoading] = useState(false);
        const [canAdd, setcanAdd] = useState(false)
          const [options, setOptions] = React.useState([]);
           const [open , setOpen] = useState(false)
        const [regions, setRegion] = useState([])
        const [patient, setPatient] = useState([])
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
    if( state ===null){
        navigate('/')
    }
    const investigationList = async e =>{
        try{
         await app.get(`/prescribedimaging/${state.id}`).then(res=>{
            setOptions(res.data)
         })
        }catch(err){
            showToastMessage(err, 'error')
        }
    }
    investigationList()
    const load = e =>{
        // edit:true, cando: false
        if((permissions.indexOf("VIEW_APPROVE_INVESTIGATION") > -1) && state.cando ){
          setcanAdd(true) 
        }
        }
         load()
        
        if(state.edit){
                const approved = async e =>{
                try{
                await app.get(`/views/results/${state.id}`).then(res=>{
                    setValue(res.data)
                })
                }catch(err){
                    showToastMessage(err, 'error')
                }
            }
            approved()
         }
         
    
},[state])

const handleSubmit = async e =>{
    try{
     const result = document.getElementById('result').value
     const staff_id = currentUser.id
     const dates = document.getElementById('dates').value
    // const status = document.getElementById('status').value
    
     
      await app.post('/post/image', {result: result, date_created: dates, staff_id: staff_id, id: state.id}).then(ers=>{
        showToastMessage(ers.data.msg, 'success')
        
        navigate('/imagingpage/',{state: state.irt})
      })

    }catch(err){
        showToastMessage(err, 'error')
    }
}
const approve = async (value, e)=>{
    try{
    const comment = document.getElementById('comment').value
   await app.put('/approve/', {msg: value, id: state.id, comment: comment, staff_id: currentUser.id}).then(res=>{
    showToastMessage(res.data.msg, 'success')
    navigate('/imagingpage/',{state: state.irt})
   })
    }catch(err){
        showToastMessage(err, 'error')
    }
}
const goback=()=>{
    history.back();
}
    return(
        <CCard>
             <ImageUl id={state.irt?.id} />
            <CCardHeader>Investigation Result</CCardHeader>
            <CCardBody>
             <DocsExample>
                <CRow>
                    <CCol xl={6}>
                        <label>Today's Date</label>
                        <CFormInput type='date' id='dates' value={moment(value.date_created).format('YYYY-MM-DD')} onChange={handleChange} />
                    </CCol>
                    
                </CRow>
                <CRow>
                <CCol xl={4}>
                    <label>Patient ID</label>
                    <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillSmile />{options.patient?.hospital_id } - {options.patient?.complete_name }</div>
                    </CCol>
                    <CCol xl={4}>
                        <label>Investjgation</label>
                         <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillBell />{options.investigation?.name }</div>
                    </CCol>
                    <CCol xl={4}>
                        <label>imaging </label>
                        <div style={{backgroundColor:'white', fontWeight:'bold'}}><AiFillStar />{options.imaging?.name }</div>
                    </CCol>
                   
                </CRow>
                <CRow>
                    <CCol xl={12}>
                        <label>Result</label>
                        <CFormTextarea rows={5} onChange={handleChange} name='result' value={value.result} id='result' ></CFormTextarea>
                    </CCol>
                    
                </CRow>
                {state.edit? <>
                <CRow>
                    
                    <CCol xl={12}>
                        <label>Comments</label>
                        <CFormTextarea name='comment' 
                         id='comment' ></CFormTextarea>
                    </CCol>
                </CRow>
                <CRow>
                    <CCol xl={6}>
                    <Button onClick={e=>{approve(1)}}>Approve</Button>
                    <Button onClick={e=>{approve(0)}}>Reject</Button>
                    </CCol>
                </CRow>
                
                   
                    </>
                :''}
                <CRow> 
                <CCol xl={6}>
                <br></br>
                    {canAdd?
                    <Stack direction="row" spacing={1}> <LoadingButton size="small"
                              onClick={(e) => handleSubmit(e)
                              }
                              endIcon={<SendIcon />}
                              loading={loading}
                              loadingPosition="end"
                              variant="contained"
                            >
                                Submit
                            </LoadingButton>
                            </Stack>
                            :''}
                    </CCol>
                    
                </CRow>
             </DocsExample>
            </CCardBody>
            <CCardFooter><Chip label='Back' onClick={goback} ></Chip></CCardFooter>
        </CCard>

    )
}
export default Result