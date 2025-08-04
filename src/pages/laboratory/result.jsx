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
import { AiFillBell } from 'react-icons/ai';
import Back from '../../components/back';

const Result = ()=>{
   
    const [loading, setLoading] = useState(false);
        const [canAdd, setcanAdd] = useState(false)
          const [options, setOptions] = React.useState([]);
         
        const [testPres, setTestPres] = useState([])
       const state  = useLocation().state
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
      
       const [value, setValue] = useState([])     
       const [inputs, setInputs] = useState({
 
       })
       const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }

useEffect(()=>{
    
    if( state === null){
        navigate('/')
    }

    const approveds = async e =>{
        try{
        await app.get(`/prescribedtest/${state.id}`).then(async res=>{
            setOptions(res.data)
            await app.get(`/tests/presciption/${res.data.test_prescription_id}`).then(o=>{
                setTestPres(o.data)
            })
            //showToastMessage(res.data.msg, 'success')
        })
        }catch(err){
            showToastMessage(err, 'error')
        }
    }
    approveds()
    const load = e =>{
        // edit:true, cando: false
        if((permissions.indexOf("WRITE_TEST_RESULT") > -1) && state.cando ){
          setcanAdd(true) 
        }
        }
         load()
        
        if(state.edit){
            const approved = async e =>{
                try{
                await app.get(`/ap/view4approveresult/${state.id}`).then( res=>{
                    setValue(res.data)
                   
                    //showToastMessage(res.data.msg, 'success')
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
     const is_abnormal = document.getElementById('is_abnormal').value
     const dates = document.getElementById('dates').value
    // const status = document.getElementById('status').value
    
     
      await app.post('/ap/view/', {result: result, date_created: dates, is_abnormal: is_abnormal, id: state.id, staff_id: currentUser.id}).then(ers=>{
        showToastMessage(ers.data.msg, 'success')
        
        navigate('/lab/',{state: state.irt})
      })

    }catch(err){
        showToastMessage(err, 'error')
    }
}
const approve = async (value, e)=>{
    try{
    const comment = document.getElementById('comment').value
   await app.put('/ap/approveresult/', {msg: value, id: state.id, comment: comment, staff_id: currentUser.id}).then(res=>{
    showToastMessage(res.data.msg, 'success')
    navigate('/lab/',{state: state.irt})
   })
    }catch(err){
        showToastMessage(err, 'error')
    }
}
    return(
        <CCard>
             <ImageUl id={state?.irt?.id} />
            <CCardHeader>Test Result</CCardHeader>
            <CCardBody>
             <DocsExample>
                <CRow>
                    <CCol xl={5}>
                    Test:
                        <div style={{backgroundColor:'white', fontSize:'20px', fontWeight:'bold'}}>
                        <AiFillBell /> {options.test?.name} 
                     </div>
                     </CCol>
                     <CCol xl={3}>
                     Sample Type:
                     <div style={{backgroundColor:'white', fontSize:'20px', fontWeight:'bold'}}>
                        {options.test_sample?.name  }
                     </div>
                
                    </CCol>
                    <CCol xl={4}>
                        <label> Assession Number:</label>
                        <div style={{backgroundColor:'white', fontSize:'20px', fontWeight:'bold'}}>{testPres.accession_number}</div>
                    </CCol>
                </CRow>
                <CRow>
                    <CCol xl={6}>
                        <label>Today's Date</label>
                        <CFormInput type='date' id='dates' value={moment(value.date_created).format('YYYY-MM-DD')} onChange={handleChange} />
                    </CCol>
                    <CCol xl={6}>
                        <label>Is_Abnormal</label>
                        <CFormSelect name='is_abnormal' 
                        value={value.is_abnormal} id='is_abnormal' onChange={handleChange}>
                            <option value={1}>Normal</option>
                            <option value={0}>Abnormal</option>
                        </CFormSelect>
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
            <CCardFooter><Back /></CCardFooter>
        </CCard>

    )
}
export default Result