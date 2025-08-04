import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, CircularProgress, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CButton, CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormCheck, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CInputGroup, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import Menu from '@mui/material/Menu';
import { formatCurreny } from '../../components/formatCurrency';
import { AiFillLock, AiFillMoneyCollect, AiTwotoneStar } from 'react-icons/ai';
import Back from '../../components/back';
import { BsSearch } from 'react-icons/bs';

const add = () =>{
   const [loading, setLoading] = useState(false);
       const [test, setTest] = useState([])
       const [patient, setPatient] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [value, setValue] = useState([])
      const [ovalues, setOvalues] = useState('')
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
      const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
        
      const change = e =>{
        try{
          var a = document.getElementById('values').value
          setFilter(a)
        }catch(err){
          
        }
          }
  
useEffect(()=>{

    var unique = new Date().valueOf()
		setDatetime(String(unique).substring(5, 15))

    if(state ===null){
        navigate('/')
    }else{
        const patients = async e =>{
            try{
             await app.get(`/patient/${state}`).then(async res=>{
             setPatient(res.data) 
             
             if(res.data.has_insurance === 0){
                setOvalues('Cash')
                setpatient_insure_id(0)
             }
             else if(res.data.has_insurance === 1){
                await app.get(`/patient-insurance/1/${state}`).then(resp=>{
                    setpatient_insure_id(resp.data.id)
                    if(resp.data.hmo.name === 'Retainership'){
                        setOvalues('Retainership')
                    }else if(resp.data.hmo.name === 'Private'){
                        setOvalues('Private')
                    }else{
                        setOvalues('NHIS')
                    }  })
             }})

            }catch(err){
                showToastMessage(err, 'error')
            }
        }
        patients()
    }

    const test = async e =>{
        try{
     await app.get(`/filter/${filter}/${ovalues}/`).then(res=>{
        setTest(res.data)
        })
        }catch(err){
        // showToastMessage(err, 'error')
        }
    }
    test()
        
 
}, [filter, ovalues, state])


const back = async(v,e )=>{
    try{
await app.get(`patient/${v}`)
.then(res=>{
   navigate('/lab/',{state: {id: res.data.id, type: res.data.patient_type, name: res.data.complete_name, hospital_id: res.data.hospital_id, age: res.data.date_of_birth  }})
  })
.catch(err=>{
showToastMessage('Unable to load data, reasons: Invalid user found', 'error')
})
    }catch(err){
        showToastMessage(err, 'error')
    }
}
const handleSubmit = async e =>{
    try{
        inputs.date_requested = document.getElementById('date_requested').value
        inputs.accession_number = document.getElementById('accession_number').value
        inputs.id = document.getElementById('permlist').value
        //inputs.amount = document.getElementById('amt').value
        //inputs.type = document.getElementById('type').value
        inputs.patientType = ovalues
        inputs.patient_id = state
        inputs.source = 'Consultation'
        inputs.requester = currentUser.id
        inputs.visit_id = id
        inputs.patient_insurance_id = patient_insure_id
        if(inputs.id ===''){
            showToastMessage('Invalid input', 'error')
        }
        else{
      await app.post('/prescribedtest/', inputs).then(res=>{
        showToastMessage('Test prescribed added successfully ', 'success')
      })
    }
    
    }catch(err){
        showToastMessage(err, 'error')
    }
}
//======================================
 const [checked, setChecked] = useState([])
const [statusState, setStatusState] = React.useState(false);
const handlelevelChange = (e, c) => {
  setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
};

const handleChecked = (value)=>{
    if(value)
   navigate('/addTestcash/', {state})
    else{
       
    }
}
    return(
       <CCard>
      
         <ImageUl id={state} />
        <CCardHeader></CCardHeader>
        <CCardBody>
             <DocsExample add='Test Prescription'>
                       <CRow>
                        <CCol xl={5}>
                            {(ovalues ===  'Cash')? '':
                            <p style={{color: 'red'}}>Use cash price for the selected patient <Switch
                                   color="primary"
                                   size="large"
                                   name="switch"
                                   id="switch"
                                   onClick={handleChecked(statusState)}
                                   onChange={() => setStatusState(prevCheck => !prevCheck) }
                                   value={statusState}
                                   checked={!!statusState}
                                /> </p>
                            }
                             <CInputGroup className="mb-3">
                    <CButton  color="secondary">
                      <BsSearch />
                    </CButton>
                    <CFormInput
                      placeholder="Search"
                      name='search'
                      id='values'
                      onChange={change}
                     
                    />
                  </CInputGroup>
               <CRow>
                <CCol xl={6}>
                    <AiFillLock />
                <label>Date Requested</label>
                <CFormInput type='date' name='date_requested' id='date_requested' onChange={handleChange} value={moment(new Date()).format('YYYY-MM-DD')} readOnly/>
                </CCol>
                
                <CCol xl={6}>
                    <label><AiFillLock />Accession_No#</label>
                    <CFormInput type='text' name='accession_number' id='accession_number' value={'Lab-' + datetime} onChange={handleChange} readOnly />
                </CCol>
                <CFormInput id='id' value={value.id} type='hidden' />
            </CRow>
            
                            <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} /><br />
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
                                        </Stack>
                                        
               <br />
                        </CCol>
                        <CCol xl={7} style={{backgroundColor: 'white'}} >
                       {
                      test.map((item)=>(
                        <>
                       <CCard style={{width:'500px', backgroundColor:'white'}}>
                    <CFormCheck
                     button={{ color: 'primary', variant: 'outline' }}
                              id={item.id}
                              checked={checked.includes(item.id)}
                              onChange={(e) => handlelevelChange(e, item)}  
                              value={item.id}
                              name="ck"
                              label={item.name}
                  />
                  
                     </CCard> 
                     <br />
                     </>          
                    ))
                   }
                        </CCol>
                       </CRow>
                        </DocsExample>
        </CCardBody>
         <CCardFooter><Back /></CCardFooter>
        </CCard>
    )
}
export default add