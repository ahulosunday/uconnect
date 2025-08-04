import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Accordion, AccordionDetails, AccordionSummary, Autocomplete, Button, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardSubtitle, CCol, CFormCheck, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableFoot, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import CircularProgress from '@mui/material/CircularProgress';
import moment from 'moment';
import { formatCurreny } from '../../components/formatCurrency';
import ImageUl from '../../components/staticImage';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Loadings from '../../components/loading';
import Back from '../../components/back';
import { FiSearch } from 'react-icons/fi';
import { AiFillMoneyCollect, AiTwotoneMoneyCollect } from 'react-icons/ai';
import Select from 'react-select';
import Checkbox from '@mui/material/Checkbox';
import { BsSearch } from 'react-icons/bs';


  
const Prescription = ()=>{
           
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [measure, setMeasure] = useState([])
           const [canAdd, setcanAdd]= useState(false)
           const [submit, setSubmit] = useState('')
           const [title, setTitle] = useState('')
           const [disabled, setdisabled] = useState(true)
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
           const [statusState, setStatusState] = useState(false);
           const [value, setValue] = useState([])
           const [filter, setFilter] = useState('A')
           const [drug, setDrug] = useState('')
            const [route, setroute] = useState([])
           const [drugType, setdrugType] = useState('')
           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
         let datas = []
         let DrugType =''
  
useEffect(()=>{
  if(state['status'] ==='Ended'){
    setdisabled(false)
  }

  const patient_insurance = async e =>{
    try{  
      if(state['has_insurance'] === 0){
            DrugType = ('Cash')
          
      }else{
       await app.get(`/patient-insurance/1/${state['id']}`).then(res=>{
            DrugType = (res.data.insurance.name)
            })
          }
       setdrugType(DrugType)
       await app.get(`/invitem/update/${DrugType}/1/2/3`).then(ox=>{
        datas = (ox.data).map((item)=>{
		     return Object.assign({
			label: item.drug.name,
			value: item.id })
        })
      setData(datas)
              
               })
          }catch(err){}
  }
  patient_insurance()
 
    const loadRoute = async e =>{
                    try{
                       setLoading(true)
                          await app.get(`/route_of_administration`).then(res=>{
                           setroute(res.data)
                             setLoading(false)
                           }).catch(err=>{
                               setLoading(false)
                             showToastMessage('Error occured while loading data ...:'+ err, 'error')
                           })
                            }catch(err){
                               setLoading(false)
                            showToastMessage('Error occured while loading data ...', 'error')
                           }
                           
                       }
                      
            loadRoute()
            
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

},[])

const changes = async (value, e)=>{
      try{
            await app.get(`/pharmacy_store_item/${value}`).then(res=>{
              if(res.data === null){
                showToastMessage('Invalid data selected ....', 'error')
                document.getElementById('values').value='';
                return false;
                }
                 
              if((res.data.drug_form === 'Drug')){
              setValue(res.data)
               }
              else{
                showToastMessage('Select Drug to continue ...', 'error');
                return false;
              }
               
          })
            }catch(err){
            showToastMessage(err, 'error')
            }
        }
   
const handleSubmit = async e =>{
try{
  
inputs.pharmacy_id = value?.id
inputs.drug_id = value.drug?.id
inputs.dosage_form_id = document.getElementById('dosage_form').value
inputs.drug_type = document.getElementById('drug_type').value
inputs.quantity_prescribed = document.getElementById('quantity_prescribed').value
inputs.quantity_to_dispense = document.getElementById('quantity_prescribed').value
inputs.route_id = document.getElementById('route_of_administration').value
inputs.frequency = document.getElementById('frequency').value
inputs.duration = document.getElementById('duration').value
inputs.notes = document.getElementById('notes').value
inputs.payment_status = 'Pending'
inputs.billing_status = 'Unbilled'
inputs.examiner = inputs.staff_id
inputs.prescribed_strength = document.getElementById('prescribed_strength').value
inputs.duration_unit = document.getElementById('duration_unit').value
inputs.drug_group = document.getElementById('drug_group').value 
inputs.visit_id = state?.visit_id
inputs.patient_id = state?.id
inputs.start_date = document.getElementById('start_date').value
inputs.inventory_id =  value.inventory_id
inputs.dosage_completed = 1
inputs.patient_insurance_id = state['patient_prescription_id']
inputs.quantity_remaining = document.getElementById('quantity_remaining').value
inputs.total_price = document.getElementById('value').value //=============
inputs.source = state?.patientGroup
inputs.ante_natal_id = state?.ante_natal_id
inputs.surgery_id = state?.surgery_id
inputs.immunization_id = state?.immunization_id

if(parseInt(quantity_prescribed) === 0 ){
    showToastMessage('Quantity of drug can not be empty', 'error')
  }
  else if(parseInt(quantity_prescribed) > parseInt(quantity_remaining)){
    showToastMessage('Invalid quantity prescribed ...', 'error')
  }
  else if((frequency ==='' )|| (duration === '') || (duration_unit === '') || (prescribed_strength === '') || (source === '') || (notes ==='')){
    showToastMessage('All field are required ...', 'error')
  }
  else{
    await app.post('/prescribeddrug/', inputs).then(res=>{
      showToastMessage('Prescription complete with status: ' + res.statusText, 'success')
    })
  }

}catch(err){
  showToastMessage(err, 'error')
}

}
const go = async()=>{
  if(statusState === false){
 await app.get(`/invitem/update/${'Cash'}/1/2/3`).then(ox=>{
        datas = (ox.data).map((item)=>{
		     return Object.assign({
			label: item.drug.name,
			value: item.id })
        })
      setData(datas)
  })
}
else{
  await app.get(`/invitem/update/${drugType}/1/2/3`).then(ox=>{
        datas = (ox.data).map((item)=>{
		     return Object.assign({
			label: item.drug.name,
			value: item.id })
        })
      setData(datas)
  })
}
}
return(
        <CCard>
            <ImageUl id={state?.id} />
            <CCardBody>
            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                
              >
                <Typography style={{color:'green', fontFamily:'cursive'}}>Examiner Info</Typography>
                </AccordionSummary>
                <AccordionDetails>
                <Typography>
            <CRow>
                            <CCol xl={4}>
                                <label>Examiner</label>
                         <CFormInput name='' readOnly value={currentUser?.surname + ' ' + currentUser?.othername} />
                            </CCol>
                            <CCol xl={4}>
                                <label>Department</label>
                                <CFormInput name='' readOnly value={currentUser?.department} />
                            </CCol>
                            <CCol xl={4}>
                                <label>Date</label>
                                <CFormInput name='start_date'  value={moment(new Date()).format('lll')} onChange={handleChange} />
                            </CCol>
                        </CRow>
                        </Typography>
                        </AccordionDetails>
                        </Accordion>
                      
                        <hr />
         <Accordion>
              <AccordionSummary
              
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                
              >
                <Typography style={{fontFamily:'cursive', color:'red'}}>Consultation Results</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                   <CTable striped style={{fontFamily:'cursive', fontSize:'12px'}}>
            <CTableHead>
            <CTableRow>
                <CTableHeaderCell>Consultation</CTableHeaderCell>
                <CTableHeaderCell>Certainty</CTableHeaderCell>
                <CTableHeaderCell>Notes</CTableHeaderCell>
                <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                <CTableHeaderCell>Created Date</CTableHeaderCell>
                
            </CTableRow>
            </CTableHead>
                  <CTableBody>

     
{
measure.length === 0? '':measure.map((item)=>{
    return(
        <CTableRow>
        <CTableDataCell>{(item.type === 'ICD10')?item.icd10_disease.diagnosis:
        item.icpc2_disease.diagnosis}</CTableDataCell>
        <CTableDataCell>{item.certainty}</CTableDataCell>
        <CTableDataCell>{item.notes}</CTableDataCell>
        <CTableDataCell>{item.user.surname}</CTableDataCell>
        <CTableDataCell>{moment(item.createdAt).format('ll')}</CTableDataCell>
        
        </CTableRow>
    )
})
}

                   </CTableBody>
          </CTable>
                </Typography>
              </AccordionDetails>
            </Accordion>

<CRow>
<CCol xl={6}>
 <DocsExample add='Prescription'>
 <CRow><CCol> <label>Search Drug {' '}<BsSearch /> </label>
  {state['has_insurance'] !== 0? 
             <span style={{alignItems: 'right', color: 'red'}}>{' '} 
             <Switch
                    color="primary"
                    size="small"
                    name="useCash"
                    id='useCash'
                    onChange={() => go(setStatusState(prevCheck => !prevCheck)) }
                    value={statusState}
                    checked={!!statusState}
                 />Use Cash drugs   </span> : ''
            }
                  <Select
               options={data}
               onChange={opt => changes(opt.value)}
             />
            
             
             </CCol></CRow>
                     <CRow>
                    <CCol xl={4}>
                            <label>Qty to dispense</label>
                            <CFormInput onChange={handleChange} style={{fontWeight:'bold'}} name='quantity_prescribed'type='number' min={0} id='quantity_prescribed' />
                        </CCol>
                        <CCol xl={4}>
                            <label>Frequency</label>
                            <CFormInput style={{fontWeight:'bold'}}  onChange={handleChange} type='text' name='frequency' id='frequency' />
                        </CCol>
                        <CCol xl={4}>
                            <label>Duration in days</label>
                            <CFormInput style={{fontWeight:'bold'}}  onChange={handleChange}  name='duration' id='duration' />
                                                   
                        </CCol>
                        </CRow>
                        <CRow>
                        <CCol xl={4}>
                            <label>Duration</label>
                            <CFormSelect style={{fontWeight:'bold'}}  onChange={handleChange} name='duration_unit' id='duration_unit' > 
                             <option>1 time a day</option>
                             <option>2 times a day</option>
                             <option>3 times a day</option>
                             <option>1 time a week</option>
                             <option>2 times a week</option>
                             <option>3 times a week</option>
                             <option>1 time a every two day</option>
                             <option>2 times a every two week</option>
                             <option>3 times a every two day</option>
                              </CFormSelect>                         
                        </CCol>
                        <CCol xl={4}>
                            <label>Strength</label>
                            <CFormInput style={{fontWeight:'bold'}}   onChange={handleChange} name='prescribed_strength' type='number' id='prescribed_strength' />
                        </CCol>
                        <CCol xl={4}>
                          <label>Start Date</label>
                          <CFormInput style={{fontWeight:'bold'}}  type='date' onChange={handleChange} name='start_date' id='start_date' />
                        </CCol>
                       
                        
                    </CRow>
                    <CRow>
                        <CCol xl={12}>
                         <label>Notes</label>
                         <CFormTextarea style={{fontWeight:'bold'}} onChange={handleChange} name='notes' id='notes'  rows={2}></CFormTextarea>
                        </CCol>
                        
                            <CFormInput type='hidden' onChange={handleChange} value={currentUser?.department} name='source' id='source' />
                      
                       
                        
                    </CRow>
                       <br />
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
                  
                    </DocsExample>

</CCol>
<CCol xl={6}>
    <DocsExample add="Drug history">
                   <CRow>
                        <CCol xl={4}>
                          <label>unit price</label><AiTwotoneMoneyCollect />
                            <CFormInput
                            style={{fontWeight:'bold'}}
                            required
                            id="value"
                            readOnly
                            type='number'
                             
                            value={(value?.unit_price)}
                            onChange={handleChange}
                            />
                        </CCol>
                        <CCol xl={4}>
                          <label>Qty remaining</label>
                        <CFormInput name='id' id='ids' value={value?.id} hidden/>
                           <CFormInput
                           style={{fontWeight:'bold'}}
                           required
                           
                           readOnly
                           id="quantity_remaining"
                           
                           type='number'
                           value={value?.quantity_remaining}
                           onChange={handleChange}
                           />
                       </CCol>
                       <CCol xl={4}>
                            <label>Drug Type</label>
                            <CFormInput style={{ fontWeight:'bold'}}  readOnly name='drug_type' onChange={handleChange} id='drug_type' value={value?.drug_type} />
                        </CCol>
                    </CRow>
                    <CRow>
                        
                        <CCol xl={4}>
                            <label>Drug Form</label>
                            <CFormInput style={{ fontWeight:'bold'}}  readOnly name='drug_form' onChange={handleChange} id='drug_form' value={value?.drug_form} />
                        </CCol>
                        <CCol xl={4}>
                            <label>Strength</label>
                            <CFormInput readOnly name='strength_input' onChange={handleChange} id='strength_input' value={value?.strength_input} type='number' min={1}/>
                        </CCol>
                        <CCol xl={4}>
                            <label>Dosage form
                            </label>
                            <CFormInput readOnly onChange={handleChange}  value={value?.dosage_form?.name} />
                            <CFormInput type='hidden' name='dosage_form' id='dosage_form' value={value?.dosage_form?.id} />
                        </CCol>
                        

                    </CRow>
                    <CRow>
                      <CCol xl={6}>
                            <label>Measurement</label>
                            <CFormInput readOnly onChange={handleChange} name='measurement' id='measurement' value={value?.measurement?.name}/>
                        </CCol>
                        <CCol xl={6}>
                            <label>Route</label>
                            <CFormInput readOnly onChange={handleChange}  value={value?.route_of_administration?.name} />
                            <CFormInput type='hidden' name='route_of_administration' id='route_of_administration' value={value?.route_of_administration?.id} />
                        </CCol>
                    </CRow>

                    <CRow>
                  
                    <CCol xl={4}>
                            <label>Unit</label>
                            <CFormInput readOnly onChange={handleChange} name='unit_id' id='unit_id' value={value?.unit?.name} />
                        </CCol>
                        <CCol xl={4}>
                            <label>Expires</label>
                            <CFormInput readOnly onChange={handleChange} name='expiration' id='expiration' value={moment(value?.expiration).format('lll')} />
                        </CCol>
                        <CCol xl={4}>
                            <label>Statue</label>
                            <CFormInput onChange={handleChange} readOnly name='status' id='status' value={value?.status} />
                        </CCol>
                    </CRow>
                    <CRow>
                      <CCol xl={4}>
                        <label>Drug Group</label>
                        <CFormInput style={{color:'red'}} name='drug_group' id='drug_group' readOnly value={value?.drug_group} onChange={handleChange} />
                      </CCol>
                      <CCol xl={4}>
                      <label>price/1</label>
                      <CFormInput style={{fontWeight:'bold'}}  readOnly value={formatCurreny.format(value?.unit_price)} />
                      </CCol>
                      <CCol xl={4}>
                        <label>Today Date</label>
                       <CFormInput type='date' disabled value={moment(new Date()).format('YYYY-MM-DD')} />
                      </CCol>
                    </CRow>
                  
                </DocsExample>
</CCol>
</CRow>
            
                <CCardFooter><Back /></CCardFooter>
            </CCardBody>
        </CCard>
    )
}
export default Prescription