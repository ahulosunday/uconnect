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


import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { BsSearch } from 'react-icons/bs';




const addImage = () =>{
   const [loading, setLoading] = useState(false);
       const [investigation, setInvestigation] = useState([])
         const [patient, setPatient] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [ovalues, setOvalues] = useState('')
      const [datetime, setDatetime] = useState(0)
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
      const [inputs, setInputs] = useState({})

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
                setLoading(false)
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
                    }
                 setLoading(false)

                })
             }
             
             })

            }catch(err){
                setLoading(false)
                showToastMessage(err, 'error')
            }
        }
        patients()
    }

    const Investigation = async e =>{
        try{
     await app.get(`/invest/${filter}/${ovalues}/`).then(res=>{
        setInvestigation(res.data)
      
        })
        }catch(err){
         //showToastMessage(err, 'error')
        }
    }

    Investigation()
        
 
}, [filter, ovalues, state])

const goback = ()=>{
    history.back();
}

const handleSubmit = async e =>{
    try{
        inputs.date_requested = moment(new Date()).format('llll')
        inputs.investigation_id = document.getElementById('permlist').value
       // inputs.amount = document.getElementById('amt').value
        //inputs.type = document.getElementById('type').value
        //inputs.imaging_id = document.getElementById('imaging_id').value
        inputs.patientType = ovalues
        inputs.patient_id = state
        inputs.source = 'Consultation'
        inputs.requester = currentUser.id
        inputs.visit_id = id
        inputs.patient_insurance_id = patient_insure_id
        inputs.is_billed = 0
        inputs.has_paid = 0
        inputs.status = 'Pending'
        inputs.ante_natal_id = null
        if(inputs.investigation_id ===''){
            showToastMessage('Invalid', 'error')
        }
        else{
      await app.post('/imaging/prescribedimaging/', inputs).then(res=>{
        showToastMessage('Investigation prescribed successfully', 'success')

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
   navigate('/addCashImaging/', {state})
    else{
       
    }
}
return(
       <CCard>
         <ImageUl id={state} />
        <CCardBody>
          
                
            <DocsExample add='Investigation'>
           <CRow>
            <CCol xl={4}>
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
 <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} />
 
               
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
            <CCol xl={8} style={{backgroundColor: 'white'}} >
           {
          investigation.map((item)=>(
            <>
           <CCard style={{width:'100%', backgroundColor:'white'}}>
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
         <CCardFooter><Link onClick={goback}>Back</Link></CCardFooter>
        </CCard>
    )
}
export default addImage