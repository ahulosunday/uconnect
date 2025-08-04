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
import { formatCurreny } from '../../components/formatCurrency';
import SendIcon from '@mui/icons-material/Send';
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
  CFormCheck,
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
import ImageUl from '../../components/staticImage';
import moment from 'moment';
import { Chip } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import Back from '../../components/back';
import { AiFillBell } from 'react-icons/ai';
import { BsSearch } from 'react-icons/bs';

 const ServiceAdds = () =>{
  const [service, setService] = useState([])
   const [loading, setLoading] = useState(false);
       const [canAdd, setcanAdd] = useState(false)
       const [patient, setPatient] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [filter, setFilter] = useState('p')
      const [value, setValue] = useState([])
      const [insurance, setInsurance] = useState([])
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
      if(state ===null){
        navigate('/')
      }
      if((permissions.indexOf("ADD_SERVICE_MAIN") > -1) && state?.status !== 'Ended'){
        setcanAdd(true)
      }

      if(state ===null){
              navigate('/')
          }else{
              const patients = async e =>{
                  try{
                   await app.get(`/patient/${state?.id}`).then(async res=>{
                   setPatient(res.data) 
                   
                   if(res.data.has_insurance === 0){
                      setOvalues('Cash')
                      setpatient_insure_id(0)
                   }
                   else if(res.data.has_insurance === 1){
                      await app.get(`/patient-insurance/1/${state?.id}`).then(resp=>{
                          setpatient_insure_id(resp.data.id)
                          if(resp.data.hmo.name === 'Retainership'){
                              setOvalues('Retainership')
                          }else if(resp.data.hmo.name === 'Private'){
                              setOvalues('Private')
                          }else{
                              setOvalues('NHIS')
                          }
      
      
                      })
                   }
                   
                   })
      
                  }catch(err){
                      showToastMessage(err, 'error')
                  }
              }
              patients()
          }

      const Loadservice = async e =>{
        try{
         await app.get(`/serv/${filter}`).then(res=>{
          setService(res.data)
         })
        }catch(err){
          showToastMessage(err, 'error')
        }
      }
       Loadservice()
   
      },[filter])

      const handleSubmit = async e =>{
        try{
       
         inputs.service_id = document.getElementById('permlist').value
         //inputs.price = document.getElementById('price').value
         inputs.patient_id = state.id
         inputs.visit_id = state.visit_id
         inputs.patient_insurance_id = patient_insure_id
         inputs.service_type = ovalues
         inputs.date_requested = moment(new Date()).format('llll')
         inputs.requester = currentUser.id
         inputs.payment_status = 'Pending'
         inputs.billing_status = 'Unbilled'
         inputs.is_urgent= 0
         inputs.quantity = 1// document.getElementById('quantity').value
         inputs.source = 'Consultation'
         //inputs.service_group = document.getElementById('type').value
          await app.post('/post/prescribedservice', inputs).then(res=>{
            showToastMessage('Service posted successfully', 'success')
          })
        }catch(err){
         showToastMessage(err, 'error')
        }
            }

            //======================================
             const [checked, setChecked] = useState([])
            const handlelevelChange = (e, c) => {
              setChecked((prevChecked) => e.target.checked ? [...prevChecked, c.id]: prevChecked.filter((item) => item !== c.id));
            };
    return(
       <CCard>
               <ImageUl id={state?.id} />
              <CCardHeader></CCardHeader>
              <CCardBody>
                   <DocsExample add='Prescribe Services'>
                             <CRow>
                              <CCol xl={5}>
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
                                  <CFormInput type="hidden" name="permlist" id="permlist" value={checked.join(",")} /><br />
                                  {state?.status === 'Ended'?'':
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
 }
                                              
                     <br />
                              </CCol>
                              <CCol xl={7} style={{backgroundColor: 'white'}} >
                             {
                            service.map((item)=>(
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
    export default ServiceAdds