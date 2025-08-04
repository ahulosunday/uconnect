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
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardSubtitle, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableFoot, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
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
import { AiFillFilter, AiOutlineUsergroupAdd } from 'react-icons/ai';
import { BsSearch } from 'react-icons/bs';
import Select from 'react-select';
import Checkbox from '@mui/material/Checkbox';

const AdditionalItem = ()=>{
           
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [measure, setMeasure] = useState([])
           const [disabled, setdisabled] = useState(true)
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
           const [value, setValue] = useState([])
           const [filter, setFilter] = useState('A')
           const [drug, setDrug] = useState([])
            const [route, setroute] = useState([])
             const [drugType, setdrugType] = useState('Cash')
             const [drug_prescription, setdrug_prescription] = useState([])
           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
  let { id } = useParams();
  let DrugType ='';
  let datas = [];
useEffect(()=>{

  if(state['status'] ==='Ended'){
    setdisabled(false)
  }

  const drug_prescription = async e =>{
    try{
     await app.get(`/prescribeddrug/${id}`).then(res=>{
       setdrug_prescription(res.data)
     }).catch(er=>{

     })
    }catch(err){

    }
  }
  drug_prescription()
  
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
       await app.get(`/invitem/update/${DrugType}/1/2/3/all`).then(ox=>{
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
                 
              if((res.data.drug_form === 'Consumable')){
              setValue(res.data)
               }
              else{
                showToastMessage('Select Consumable to continue ...', 'error');
                return false;
              }
               
          })
            }catch(err){
            showToastMessage(err, 'error')
            }
        }

const handleSubmit = async e =>{
try{
inputs.drug_id = value.drug?.id
inputs.dosage_form_id = document.getElementById('dosage_form').value
inputs.drug_type = document.getElementById('drug_type').value
inputs.quantity_prescribed = document.getElementById('quantity_prescribed').value
inputs.quantity_to_dispense = document.getElementById('quantity_prescribed').value
//inputs.route_id = document.getElementById('route_of_administration').value
//inputs.frequency = document.getElementById('frequency').value
//inputs.duration = document.getElementById('duration').value
//inputs.notes = document.getElementById('notes').value
inputs.payment_status = 'Pending'
inputs.billing_status = 'Unbilled'
inputs.examiner = inputs.staff_id
//inputs.prescribed_strength = document.getElementById('prescribed_strength').value
//inputs.duration_unit = document.getElementById('duration_unit').value
//inputs.drug_group = document.getElementById('drug_group').value 
inputs.visit_id = state?.visit_id
inputs.patient_id = state?.id
inputs.start_date = document.getElementById('start_date').value
inputs.inventory_id =  value.inventory_id
inputs.dosage_completed = 1
inputs.patient_insurance_id = state?.patient_prescription_id
inputs.quantity_remaining = document.getElementById('quantity_remaining').value
inputs.total_price = document.getElementById('value').value //=============
inputs.source = state?.patientGroup
inputs.surgery_id = state?.surgery_id
inputs.drug_form = document.getElementById('drug_form').value
inputs.prescribed_drug_id = drug_prescription.id
inputs.drug_prescription_id = drug_prescription.drug_prescription_id
inputs.ante_natal_id = state?.ante_natal_id
inputs.pharmacy_id = value?.id
inputs.dispense_status = 'Pending'
inputs.original_total_price = (parseFloat(inputs.total_price) * (parseFloat(inputs.quantity_to_dispense)))
//inputs.drug = values.split('_')[1]
/*
inputs.strength_id =''

inputs.strength_input = document.getElementById('strength_input').value
inputs.unit_id = document.getElementById('unit_id').value
inputs.expiration = document.getElementById('expiration').value
inputs.status = document.getElementById('status').value
inputs.source = document.getElementById('source').value
*/


  
   if(parseInt(quantity_prescribed) === 0 ){
    showToastMessage('Quantity of drug can not be empty', 'error')
  }
  else if(parseInt(quantity_prescribed) > parseInt(quantity_remaining)){
    showToastMessage('Invalid quantity prescribed ...', 'error')
  }
  else{
    await app.post('/additional-item/', inputs).then(res=>{
      showToastMessage('Prescription complete with status: ' + res.statusText, 'success')
     
    })
     window.location.reload();
  }

}catch(err){
  showToastMessage(err, 'error')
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
                <Typography style={{fontFamily:'cursive', color:'green'}}>Examiner Info</Typography>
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
                      
              <CRow>
                <CCol xl={4}>
                  <DocsExample style={{fontFamily:'cursive'}} add='Additional Items'>
                    <CRow>
                       <CCol xl={12}><label>Search</label>{' '}<BsSearch size={16}/>
           
                  <Select 
                  options={data}
                  onChange={opt => changes(opt.value)}
                  />
                                              
                        </CCol>
                    </CRow>
                    <CRow style={{fontFamily:'cursive'}}>
                    <CCol xl={12}>
                            <label >Qty to dispense</label>
                            <CFormInput onChange={handleChange} name='quantity_prescribed' style={{fontWeight:'bold'}}
                            type='number' min={0} id='quantity_prescribed' />
                        </CCol>
                       </CRow>
                       <CRow>
                        <CCol xl={12}>
                          <label>Start Date</label>
                          <CFormInput type='date'  onChange={handleChange} name='start_date' id='start_date' />
                        </CCol>
                           </CRow>
                       <CRow>       
                        <CCol xl={12}>
                            <CFormInput type='hidden' onChange={handleChange} value={currentUser?.department} name='source' id='source' />
                        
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
                   
                    </DocsExample>
                </CCol>
                <CCol xl={8}>

                <DocsExample add="Items History">
                    <Typography>
                      
                    <CRow>
                  
                        <CCol xl={4}>
                          <label>Unit_price</label>
                            <CFormInput
                            
                            required
                            id="value"
                            readOnly
                            type='number'
                            helperText='Unit Price'
                          
                            value={(value?.unit_price)}
                            onChange={handleChange}
                            />
                        </CCol>
                        <CCol xl={4}>
                          <label>Quantity_remaining</label>
                        <CFormInput name='id' id='ids' value={value?.id} hidden/>
                           <CFormInput
                          
                           required
                           readOnly
                           id="quantity_remaining"
                           
                            helperText='Quantity Remain'
                           type='number'
                           value={value?.quantity_remaining}
                           onChange={handleChange}
                           />
                       </CCol>
                       <CCol xl={4}>
                            <label>Drug Type</label>
                            <CFormInput style={{fontWeight:'bold'}} readOnly name='drug_type' onChange={handleChange} id='drug_type' value={value?.drug_type} />
                        </CCol>
                    </CRow>
                    <CRow>
                        
                        <CCol xl={4}>
                            <label>Drug Form</label>
                            <CFormInput readOnly style={{fontWeight:'bold'}} name='drug_form' onChange={handleChange} id='drug_form' value={value?.drug_form} />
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
                            <CFormInput readOnly onChange={handleChange} name='expiration' id='expiration' value={moment(value?.expiration).format('ll')} />
                        </CCol>
                        <CCol xl={4}>
                            <label>Statue</label>
                            <CFormInput onChange={handleChange} readOnly name='status' id='status' value={value?.status} />
                        </CCol>
                    </CRow>
                    <CRow>
                      <CCol xl={4}>
                        <label>Drug Group</label>
                        <CFormInput name='drug_group' id='drug_group' readOnly value={value?.drug_group} onChange={handleChange} />
                      </CCol>
                      <CCol xl={4}>
                        <label>Unit price</label>
                        <CFormInput style={{fontWeight:'bolder'}} value={formatCurreny.format(value?.unit_price) } /></CCol>
                      <CCol xl={4}>
                        <label>Today's Date</label>
                        <CFormInput type='date' value={moment(new Date()).format('YYYY-MM-DD')} />
                      </CCol>
                    </CRow>
                     </Typography>
                </DocsExample>
                </CCol>
              </CRow>
  

           <CCardFooter><Back /></CCardFooter>
            </CCardBody>
        </CCard>
    )
}
export default AdditionalItem