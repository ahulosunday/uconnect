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
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableFoot, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import ImageUl from '../../components/staticImage';

const Antenatal_triage = () =>{
           const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const state  = useLocation().state
           const [canAdd, setcanAdd]= useState(false)
           const [submit, setSubmit] = useState('')
           const [title, setTitle] = useState('')
           const [disabled, setdisabled] = useState(false)
           const [open , setOpen] = useState(false)
           const [value, setValue] = useState(0)

           const [datas, setDatas] = useState([]);
            const [country, setcountry] = useState([]);
             const [lga, setLga] = useState([]);
              const [states, setstates] = useState([]);
             const [dataDependant, setDataDependant] = useState([]);
              const [dataHmo, setDataHmo] = useState([]);
              const [patient_insurance_id, setpatient_insurance_id] = useState([]);
              

           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
           const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
        const handleClickOpen = (e) => {
            if(state.status === 'Ended'){
                 showToastMessage('Not allowed', 'error')
                 return false
            }{
          setValue(e)
           if(e === 0){
            setSubmit('Save')
            setTitle('New Ante-natal Triage')
           }
           else{
            setSubmit('Save Update')
                setTitle('Update Ante-natal Triage')
  const views = async c =>{
    await app.get(`/ante-natals/1/one/${e}`).then(re=>{
     setInputs(re.data)
    })
  }
        views()
       }
            setOpen(true);

          }}
         
const handleClose = () => {
            setOpen(false);
          };
         
       useEffect(()=>{
        
           if(!(permissions.indexOf("VIEW_ANTE_TRIAGE") > -1)){
               navigate('/')
                  }
              const patient = async(e)=>{
    try{
 await app.get(`/patient/${state?.id}`).then( async res=>{
  setDatas(res.data)
  setcountry(res.data.country.name)
  setLga(res.data.lga.name)
  setstates(res.data.state.name)
  if(res.data.has_insurance === 1){
    await app.get(`/patient/patient/principal/getAllDependant/${res.data.id}/`).then( async result =>{
      
    setDataDependant(result.data)
    await app.get(`/patient-insurance/1/2/${res.data.id}`).then(async op=>{
       setDataHmo(op.data)
       setpatient_insurance_id(op.data[0])
           })
    .catch(er=>{
       showToastMessage(er, 'error')
    })
    }).catch(rest =>{
     showToastMessage(rest, 'error')
    })
  }

 }).catch(err=>{

 })
    }
    catch(err){
 showToastMessage(err, 'error')
    }
}
patient()
   
               
               const viewByVisit = async e =>{
                 try{
                await app.get(`/ante-natal/all/result/1/${state['id']}`)
                .then(res=>{
                 if(res.data.length === 0){

                }else{
                    setData(res.data)
                }
                }).catch(err=>{

                })

                }catch(err){

                }
               }
               viewByVisit()
            }, [])

    const handleSubmit = async e =>{
        try{
            if(value !== 0){
                setSubmit('Save Update')
                setTitle('Update Ante-natal Triage')
                inputs.patient_id = state['id']
     inputs.visit_id =   state['visit_id']
     inputs.body_mass_index = document.getElementById('body_mass_index').value
     inputs.ante_natal_id =state['id']
     inputs.id = value

     await app.put('/ante/natals/updates/', inputs).then(res=>{
        showToastMessage('Transaction completed with status: ' + res.statusText, 'success')
     })
            }else{
     inputs.patient_id = state['id']
     inputs.visit_id = state['visit_id']
     inputs.body_mass_index = document.getElementById('body_mass_index').value
     inputs.ante_natal_id =  state['id']
     await app.post('/ante-natals/add/', inputs).then(res=>{
      showToastMessage('Transaction completed with status: ' + res.statusText, 'success')
      navigate('/visits/' + res.data.id, {state:state})
     }).catch(errr=>{

     })}
        }catch(err){
showToastMessage(err, 'error')
        }
    }

    const Ante_Natal_triage = async e =>{
        navigate('/patient/details/ante/natal/add/1', {state: state} )
       }
const goback = ()=>{
    history.back();
}
    return(
        <>
        <ImageUl id={state['id']} />
         <CTable>
                        <CTableRow>
                            <CTableDataCell>
                            <Link onClick={Ante_Natal_triage} state={state}><Button color='warning'>Triage</Button></Link>

                             <Link to={'/observation/list/list/1'} state={state}><Button color='warning'>Observation</Button></Link>

                            <Link to={'/previous-pregnancy/list/'} state={state}><Button color='warning'>Previous Pregnanvy</Button></Link>

                            <Link to={'/medical-note/add'} state={state}><Button color='warning'>Medical Notes</Button></Link>

                           <Link to={'/prescription/'} state={{id: datas.id, type: datas.patient_type, name: datas.complete_name, hospital_id: datas.hospital_id, age: datas.date_of_birth, visit_id: state?.visit_id, status: state?.status, has_insurance: datas.has_insurance , patient_insurance_id: patient_insurance_id.id, patientGroup: 'Antenatal', ante_natal_id: datas.id, surgery_id: null, immunization_id: null }}><Button color='warning'>Prescription</Button></Link>
                          
                          
                          <Link to={`/nursing/view/${state?.visit_id}`}  state={{id: datas.id, type: datas.patient_type, name: datas.complete_name, hospital_id: datas.hospital_id, age: datas.date_of_birth, visit_id: state?.visit_id, status: state?.status, has_insurance: datas.has_insurance , patient_insurance_id: patient_insurance_id.id, patientGroup: 'Antenatal', ante_natal_id: datas.id }}><Button color='warning'>Amission</Button></Link>

                          <Link to={'/delivery/list/'} state={{id: datas.id, type: datas.patient_type, name: datas.complete_name, hospital_id: datas.hospital_id, age: datas.date_of_birth, visit_id: state?.visit_id, status: state?.status, has_insurance: datas.has_insurance , patient_insurance_id: patient_insurance_id.id, patientGroup: 'Antenatal', ante_natal_id: datas.id }}><Button color='warning'>Delivery</Button> </Link>

                            </CTableDataCell>
                            <CTableDataCell></CTableDataCell>
                        </CTableRow>
                        
                      </CTable>

                      
<DocsExample add='Ante-natal triage'>
    {(permissions.indexOf("ADD_ANTE_TRIAGE") > -1)?
    <Link onClick={e=>{handleClickOpen(0)}} state={state}>
          <Chip size='small' style={{cursor:'pointer'}} label='Add New' ></Chip></Link>:''}
          <div style={{textAlign:'right'}}><Chip label='Back' onClick={goback} ></Chip></div>
          <br></br>
    <CTable striped style={{fontSize:'12px', overflow:'auto'}}>
        <CTableHead>
            <CTableRow>
                <CTableDataCell colSpan={2}>Date_Last_created</CTableDataCell>
                <CTableDataCell>Next_Appointment_Date</CTableDataCell>
                <CTableDataCell>VisitID</CTableDataCell>
                <CTableDataCell>Weight</CTableDataCell>
                <CTableDataCell>Height</CTableDataCell>
                <CTableDataCell>BMI</CTableDataCell>
                <CTableDataCell>Urinalysis_Protein</CTableDataCell>
                <CTableDataCell>Urinalysis_Glucose</CTableDataCell>
                <CTableDataCell>Pallor</CTableDataCell>
                <CTableDataCell>BP</CTableDataCell>
                <CTableDataCell>Maturity</CTableDataCell>
                <CTableDataCell>Oedema</CTableDataCell>
                <CTableDataCell>Presentation</CTableDataCell>
                <CTableDataCell>Foetal_Heart_Rate</CTableDataCell>
                <CTableDataCell>Fundal_Height</CTableDataCell>
                <CTableDataCell>RSVT</CTableDataCell>
                <CTableDataCell>Comment</CTableDataCell>
            </CTableRow>
        </CTableHead>
        <CTableBody>
            {
                data.map((item)=>{
                    return(
<CTableRow>
                <CTableDataCell colSpan={2}>
                {(permissions.indexOf("EDIT_ANTE_TRIAGE") > -1)?
                    <Link onClick={e=>{handleClickOpen(item.id)}} state={state}>{moment(item.createdAt).format('lll')}</Link>: moment(item.createdAt).format('lll')}</CTableDataCell>
                <CTableDataCell>{moment(item?.next_appointment_date).format('lll')}</CTableDataCell>
                <CTableDataCell>{state['visit_id']}</CTableDataCell>
                <CTableDataCell>{item.weight}</CTableDataCell>
                <CTableDataCell>{item.height}</CTableDataCell>
                <CTableDataCell>{item.bmi}</CTableDataCell>
                <CTableDataCell>{item.urinalysis_protein}</CTableDataCell>
                <CTableDataCell>{item.urinalysis_glucose}</CTableDataCell>
                <CTableDataCell>{item.pallor}</CTableDataCell>
                <CTableDataCell>{item.blood_pressure}</CTableDataCell>
                <CTableDataCell>{item.maturity}</CTableDataCell>
                <CTableDataCell>{item.oedema}</CTableDataCell>
                <CTableDataCell>{item.presentation}</CTableDataCell>
                <CTableDataCell>{item.foetal_heart_rate}</CTableDataCell>
                <CTableDataCell>{item.fundal_height}</CTableDataCell>
                <CTableDataCell>{item.rvst}</CTableDataCell>
                <CTableDataCell>{item.comments}</CTableDataCell>
            </CTableRow>
                    )
                })
            }
        
        </CTableBody>
        <CTableFoot></CTableFoot>
    </CTable>
</DocsExample>

<Dialog open={open} onClose={handleClose} >
			<DialogTitle>Ante Natal Triage</DialogTitle>
			<DialogContent style={{width:'600px'}}> 
<CCard xl={12}>
         
    <CCardHeader style={{backgroundColor:'aliceblue', color:'black', fontFamily:'cursive'}}>  {title}  </CCardHeader>
   
    <CCardBody>
        <CRow>
            <label>Weight</label>
            <CCol xl={12}><CFormInput name='weight' type='number' value={inputs.weight} onChange={handleChange} label='Enter the weight in Kg' /></CCol>
        </CRow>
        <CRow>
            <label>Height</label>
            <CCol xl={12}><CFormInput name='height'type='number' value={inputs.height} onChange={handleChange} label='Enter the weight in m' /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>BMI</label>
            <CCol xl={12}><CFormInput name='body_mass_index' type='number' id='body_mass_index' value={((inputs.weight)/inputs.height)} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
        <label>Urinalysis Protein</label>
            <CCol xl={12}><CFormInput name='urinalysis_protein' value={inputs.urinalysis_protein} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <br></br>
            <label>Urinalysis Glucose</label>
            <CCol xl={12}><CFormInput name='urinalysis_glucose' value={inputs.urinalysis_glucose} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Pallor</label>
            <CCol xl={12}><CFormInput name='pallor' value={inputs.pallor} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Blood Pressure</label>
            <CCol xl={12}><CFormInput name='blood_pressure' 
            value={inputs.blood_pressure} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Maturity</label>
            <CCol xl={12}><CFormInput name='maturity' value={inputs.maturity} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Oedema</label>
            <CCol xl={12}><CFormInput name='oedema' value={inputs.oedema} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Presentation</label>
            <CCol xl={12}><CFormInput name='presentation' value={inputs.presentation} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Foetal Heart_rate</label>
            <CCol xl={12}><CFormInput name='foetal_heart_rate' value={inputs.foetal_heart_rate} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Fundal_height</label>
            <CCol xl={12}><CFormInput name='fundal_height' value={inputs.fundal_height} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>RVST</label>
            <CCol xl={12}><CFormInput name='rvst' value={inputs.rvst} onChange={handleChange}  /></CCol>
        </CRow>
        <br></br>
        <CRow>
            <label>Next Appointment_Date</label>
            <CCol xl={12}><CFormInput name='next_appointment_date' value={moment(inputs.next_appointment_date).format('YYYY-MM-DD')} onChange={handleChange} type='date' /></CCol>
        </CRow>
        <CRow>
            <label>Comment</label>
            <CCol xl={12}><CFormTextarea rows={4} name='comments' value={inputs.comments} onChange={handleChange}  ></CFormTextarea></CCol>
        </CRow>
        <br />
        { (permissions.indexOf("ADD_TRIAGE")) > -1? 
                                           <Stack direction="row" spacing={1}> <LoadingButton size="small"
                                            endIcon={<SendIcon />}
                                            loading={loading}
                                            loadingPosition="end"
                                            variant="contained"
                                            disabled={disabled}
                                            onClick={handleSubmit}
                                          >
                                            <span>{submit}</span>
                                          </LoadingButton>
                                         
                                         </Stack> : '' 
                                         }
    </CCardBody>
</CCard>
</DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
             
            </DialogActions>
          </Dialog>

</>
    )
}
export default Antenatal_triage