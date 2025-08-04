import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableFoot, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import CircularProgress from '@mui/material/CircularProgress';
import moment from 'moment';
import ImageUl from '../../components/staticImage';
import Select from 'react-select';

const Diagnose = ()=>{
           
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [disabled, setdisabled] = useState(true)
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
            const [Id, setId] = useState(null)
           const [filter, setFilter] = useState('a')
           const [value, setValue] = useState(0)
           const [distinct, setDistinct ]= useState([])
            let datas = []
            let datas2 = []
          

           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
const handleChanges = async (value, e) =>{
setFilter(value)
}
        const changes = async (value, e)=>{
          await app.get(`/icpc2_diseases/${value}/name/filter/`).then(res=>{
                if(res.data !== null){
                  setValue(res.data.code )
                  setId(res.data.id)
                }
                else{
                  setdisabled(false)
                  showToastMessage('No data found', 'error')
                }
               })
              }
        

useEffect(()=>{
  if(state['status'] ==='Ended' || state === null){
    setdisabled(false)
  }
    const distinct = async e =>{
      await app.get('/distinct/').then(res=>{
        datas = (res.data).map((item)=>{
		     return Object.assign({
			label: item.subcode,
			value: item.subcode })
        })
        setDistinct(datas)
      })
    }
    const icpc2_diseases = async e =>{
        try{
            await app.get(`/icpc2_diseases/all/${filter}`).then(res=>{
              datas2 = (res.data).map((item)=>{
		     return Object.assign({
			label: item.diagnosis,
			value: item.id })
        })
              setData(datas2)
              
            }).catch(rr=>{})
              }catch(err){}
    }
    icpc2_diseases();
    distinct();
},[filter])



const handleSubmit = async e =>{
try{
    const certainty = document.getElementById('certainty').value
    const comment = document.getElementById('comment').value
    if(certainty ==='' || comment ==='' || Id ===''){
       showToastMessage('Fill the form correctly ...', 'error')
       return false
    }
    await app.post('/diagnose/',{diagnosis_id:Id, certainty: certainty, notes: comment, type: 'ICPC2',visit_id: state?.visit_id, staff_id:currentUser?.id, patient_id: state?.id})
.then(res=>{
  navigate('/diagnose/list/', {state:state})
    showToastMessage('Successfully posted', 'success')
    window.location.reload()
})
}catch(err){
showToastMessage(err, 'error')
setdisabled(true)
}
}
const goback =()=>{
  history.back();
}
return(
        <CCard>
         
            <CCardBody style={{fontFamily:'cursive', fontSize:'13px'}}>
              <Link to={'/CsvUploaderDiagnosis/'}>Diagnosis Upload for admin only</Link>
            
                <DocsExample add='Diagnosis'>
                   
                <Typography style={{backgroundColor:'white'}}>
                    <CRow>
                        <CCol xl={12}>
                          Search
             <Select
               options={distinct}
               onChange={opt => handleChanges(opt.value)}
             />
                        </CCol>
                        </CRow>
                        <CRow>
                        <CCol xl={12}>
                            <label>Sub</label>

                             <Select
               options={data}
               onChange={opt => changes(opt.value)}
             />
                            
                        </CCol>
                    </CRow>
                    <CRow>
                      <CCol xl={12}>
                        Code
                        <CFormInput
                           
                            required
                            id="value"
                           
                            value={value}
                            
                            />
                      </CCol>
                      </CRow>
                        <CRow>
                        <CCol xl={12}>
                            <label>Certainty</label>
                            <CFormInput name='certainty' id='certainty'  />
                        </CCol>
                    </CRow>
                    <CRow>
                        <CCol xl={12}>
                         <label>Remark</label>
                         <CFormTextarea  name='comment' id='comment'  rows={4}></CFormTextarea>
                        </CCol>
                        
                    </CRow>
                    
                    <CRow>
                        <CCol xl={12}>
                            <br></br>
                            {disabled?
                        <Stack direction="" spacing={1}> <LoadingButton size="small"
                       endIcon={<SendIcon />}
                       loading={loading}
                       loadingPosition="end"
                       variant="contained"
                       onClick={handleSubmit}
                     >
                       <span>
                         Submit</span>
                     </LoadingButton> 
                    </Stack>
                    :''}
                        </CCol>
                    </CRow>
                    </Typography>
                </DocsExample>

            </CCardBody>
        </CCard>
    )
}
export default Diagnose