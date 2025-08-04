import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { per_page, startIndex } from '../../helpers/paging_indexes';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { DocsExample } from '../../components'
import Loadings from '../../components/loading';
import { formatCurreny } from '../../components/formatCurrency';
import { Chip, TableHead } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import SendIcon from '@mui/icons-material/Send';
import moment from 'moment'
import ImageUl from '../../components/staticImage';
import { AiFillLock, AiFillStar } from 'react-icons/ai';
import { BsSearch } from 'react-icons/bs';

const antenatal_accountAdd = ()=>{
         const [service, setService] = useState([])
    const [data, setData] = useState([]);
           const [loading, setLoading]= useState(false)
           const {currentUser, permissions } = useContext(AuthContext);
           const navigate = useNavigate()
           const [ovalues, setOvalues] = useState('')
           const [values, setValue] = useState([])
           const [amt, setAmount] = useState(0)
           const [insurance_id, setInsurance_id] = useState(null)
           const [ids, setIds] = useState(0)
          const loc = useLocation().state
           const [title, setTitle]= useState('')
           const [submit, setSubmit] = useState('')
           const [primary, setPrimary]= useState(null)
           const [canUpdate, setCanUpdate] = useState(false)
           const [filter, setFilter ] = useState('anc')
           const [ inputs, setInputs ] = useState({
              staff_id: currentUser?.id,
              department: currentUser?.department,
           })
   
            let { id } = useParams();

    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }
    useEffect(()=>{
        if(!(permissions.indexOf("ADD_PATIENT") > -1) || !currentUser){
                navigate('/')
              }


              const view = async e =>{
                try{
                await app.get(`/antenatals/one/${loc?.id}`).then(async ress=>{
                        if(ress.data=== null){
                                await app.get(`/patient/${loc?.id}`).then(res=>{
                                        setData(res.data)
                                        setSubmit('Save')
                                        setTitle('New Ante Natal Registration')
                                        setCanUpdate(false)  
                                     }).catch(err=>{
                    
                                     })
                                
                        }else{
                                await app.get(`/patient/${loc?.id}`).then(res=>{
                                        setData(res.data)  
                                     }).catch(err=>{
                    
                                     })
                                     setCanUpdate(true)
                                setSubmit('Save Update')
                                setTitle('Update Record')
                                setInputs(ress.data) 

                         
                }

        })
                }catch(err){

                }
              }
              view()

 const Loadservice = async e =>{
        try{
         await app.get(`/serv/${filter}/all`).then(res=>{
          setService(res.data)
         
         })
        }catch(err){
          showToastMessage(err, 'error')
        }
      }
       Loadservice()
     
          const patients = async e =>{
                  try{
                   await app.get(`/patient/${loc?.id}`).then(async res=>{
                   
                
                   if(res.data.has_insurance === 0){
                      setOvalues('Cash')
                      setInsurance_id(null)
                      
                   }
                   else if(res.data.has_insurance === 1){
                      await app.get(`/patient-insurance/1/${loc?.id}`).then(resp=>{
                          
                          if(resp.data.hmo.name === 'Retainership'){
                              setOvalues('Retainership')
                              setInsurance_id(resp.data.id)
                          }else if(resp.data.hmo.name === 'Private'){
                              setOvalues('Private')
                               setInsurance_id(resp.data.id)
                          }else{
                              setOvalues('NHIS')
                               setInsurance_id(resp.data.id)
                          }
      
      
                      })
                   }
                   
                   })
      
                  }catch(err){
                      showToastMessage(err, 'error')
                  }
              }
              patients()
    }, [filter])

          const change = e =>{
        try{
          var a = document.getElementById('values').value
          setFilter(a)
        }catch(err){
          
        }
          }
  
       const changes = async e=>{
        try{
            var a = document.getElementById('values').value
                              if(a==='') return
                              a = a.split(' ')[0]
                            
                              await app.get(`/service/${a}/`).then(res=>{
                                  setValue(res.data)

                                  switch(ovalues){
                                    case 'Cash':
                                        setAmount(res.data.price)
                                        setIds(res.data.id)
                                         setPrimary(res.data.type)
                                        break
                                    case 'Retainership':
                                      setAmount(res.data.price)
                                      setIds(res.data.id)
                                       setPrimary(res.data.type)
                                        break
                                    case 'Private': 
                                    setIds(res.data.id)
                                    setAmount(res.data.price)
                                     setPrimary(res.data.type)
                                             break
                                    case 'NHIS':
                                      setAmount(res.data.price)
                                      setIds(res.data.id)
                                       setPrimary(res.data.type)
                                                break
                                            }
                                           
                                  
                                })
                              }catch(err){
                  
                              }
                          }
          
    const handleSubmit = async e =>{
        try{
        inputs.nhis_status = 'Pending'
        inputs.primary = primary
        inputs.insurance_id = insurance_id
        inputs.antenatal_id = loc?.id
        inputs.service_id = ids
        inputs.amount = amt
        inputs.visit_id = loc?.visit_id
        inputs.type = loc?.type
        inputs.service_type = ovalues
        if(canUpdate){
        await app.put('/antenatals/', inputs).then(resp=>{
      showToastMessage('Updation complete with status: ' + resp.statusText, 'success')
        }).catch(errr=>{

        })
        }
        else{ 
       
         inputs.patient_id = loc?.id
         inputs.antenatal_number = loc?.id
         inputs.id = loc?.id
        await app.post('/antenatals', inputs).then(res=>{
         showToastMessage('Transaction complete with status: ' + res.statusText, 'success')
        }).catch(err=>{
       showToastMessage(err, 'error')
        })
        }
        navigate('/patient/details/antenatal/add', {state:{id: loc?.id}})
      }catch(err){

    }
    }
const goback = () =>{
        history.back();
}
    return(
        <fieldset>
               <ImageUl id={loc?.id} />
        
        <CCard>
            
            <CCardBody>
                <Chip label='Back' onClick={goback}></Chip>
                <DocsExample add={title}>
                 <CRow>
                    <CCol xl={6}>
                        <AiFillStar />
            <CFormInput  type="text" label="Patient Name"  value={data?.hospital_id + ' ' + data?.complete_name} />
                    </CCol>
                    <CCol xl={6}>
                        <AiFillLock />
            <CFormInput  type="text"  label="Ante Natal Number" onChange={handleChange}  name='antenatal_number'  value={loc?.id} />
                    </CCol>
                 </CRow>
                 <CRow>
                    <CCol xl={6}>
            <CFormInput  type="text" label="Parity" onChange={handleChange}  name='parity' value={inputs?.parity}  />
                    </CCol>
                    <CCol xl={6}>
            <CFormInput  type="text"  label="Gravida" onChange={handleChange}  name='gravida' value={inputs?.gravida} />
                    </CCol>
                 </CRow>
                 <CRow>
                    <CCol xl={6}>
            <CFormInput  type="date" label="last_menses_period" onChange={handleChange}  name='last_menses_period' value={inputs?.last_menses_period}  />
                    </CCol>
                     <CCol xl={6}>
            <CFormInput  type="date" label="Estimated_concept_time" onChange={handleChange}  name='estimated_concept_time' value={moment(inputs?.estimated_concept_time).format('YYYY-MM-DD')}  />
                    </CCol> 
                     </CRow>
                 <CRow>
                        <CCol xl={6}>
            <CFormInput  type="date"  label="Estimated_delivery_date" onChange={handleChange}  name='estimated_delivery_date' value={moment(inputs?.estimated_delivery_date).format('YYYY-MM-DD')} />
                    </CCol>
                
                  
                    <CCol xl={6}>
            <CFormInput  type="text"  label="Fetal_age" onChange={handleChange}  name='fetal_age' value={inputs?.fetal_age} />
                    </CCol>
                 </CRow>
                 <CRow>
                    <CCol xl={6}>
            <CFormInput  type="text" label="Medical_history" onChange={handleChange}  name='medical_history' value={inputs?.medical_history} />
                    </CCol>
                    <CCol xl={6}>
            <CFormInput  type="text"  label="Family_history" onChange={handleChange}  name='family_history' value={inputs?.family_history}  />
                    </CCol>
                 </CRow>
                 <CRow>
                    <CCol xl={6}>
            <CFormInput  type="text" label="Blood_transfusion_history" onChange={handleChange}  name='blood_transfusion_history' value={inputs?.blood_transfusion_history} />
                    </CCol>
                    <CCol xl={6}>
            <CFormInput  type="text"  label="Surgical_history" onChange={handleChange}  name='surgical_history' value={inputs?.surgical_history} />
                    </CCol>
                 </CRow>
                 <CRow>
                    <CCol xl={6}>
            <CFormInput  type="date" label="start_date" onChange={handleChange}  name='start_date' value={moment(inputs?.start_date).format('YYYY-MM-DD')} />
                    </CCol>
                    <CCol xl={6}>
            <CFormInput  type="date"  label="end_date" onChange={handleChange}  name='end_date' value={moment(inputs.end_date).format('YYYY-MM-DD')}  />
                    </CCol>
                 </CRow>
                 <CRow>
                    <CCol xl={6}>
            <CFormSelect label="Account_status" onChange={handleChange}  name='account_status' value={inputs?.account_status} >
                <option>--select--</option>
                <option>ACTIVE</option>
                <option>INACTIVE</option>
                <option>COMPLETED</option>
                <option>DISCONTINUED</option>
                </CFormSelect>
                    </CCol>
                    <CCol xl={6}>
            <CFormInput  type="text"  label="For_whom" onChange={handleChange}  name='for_whom' value={inputs?.for_whom} />
                    </CCol>
                 </CRow>
                 <CRow>
        <CCol xl={6}>
                                             
        <label>Service Name</label>{' '} <BsSearch />
        <div>
        <CFormInput type="text" list="datalist" style={{fontWeight:'bold'}} id='values' onBlur={changes} onChange={change} />
        <datalist id="datalist">
        {
        service.map((item)=>(
        <option value={item?.id + ' ' + item?.name} />
         ))
        }
         </datalist>
         </div>
         </CCol>
         <CCol xl={6}>
                <label>Amount</label>
                <CFormInput name='amount' type='hidden' id='amount' value={amt} />
                <CFormInput value={formatCurreny.format(amt)}  />
         </CCol>
                 </CRow>
                 <br></br>
                 { (permissions.indexOf("ADD_PATIENT")) > -1? 
                                           <Stack direction="row" spacing={1}> <LoadingButton size="small"
                                            endIcon={<SendIcon />}
                                            loading={loading}
                                            loadingPosition="end"
                                            variant="contained"
                                            onClick={handleSubmit}
                                          >
                                            <span>{submit}</span>
                                          </LoadingButton>
                                         
                                         </Stack> : '' 
                                         }
                </DocsExample>
            </CCardBody>
            <CCardFooter></CCardFooter>
        </CCard>
        </fieldset>

    )
}
export default antenatal_accountAdd