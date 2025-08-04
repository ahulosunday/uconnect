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
  CFormTextarea,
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
import { AiFillLock, AiFillStar } from 'react-icons/ai';


const immunization = () =>{
       const [value, setValue] = useState([])
          const [loading, setLoading] = useState(false);
              const [immNumber, setImmNuber] = useState(0)
                const [visit, setVisit] = React.useState([]);
                 const [open , setOpen] = useState(false)
                 const [data, setData] = useState([])
                 const [patient_type, setPatient_type] = useState('Cash')
                const [service_id, setservice_id]=useState([])
                const [getOne, setGetOne] = useState([])
              const [country, setcountry] = useState([])
              const [lga, setLga] = useState([])
              const [dataHmo, setDataHmo] = useState([])
              const [patient_prescription_id, setpatient_prescription_id] =useState(null)
              const [patient, setPatient] = useState([])
               const state  = useLocation().state
              const {currentUser, permissions } = useContext(AuthContext);
              const navigate = useNavigate()
            const [inputs, setInputs] = useState({
             
                   })
            const [at_birth, setAt_birth] = useState({

                   })
            const [other_children, setOther_children ] = useState({

            })
let {id } = useParams()

    useEffect(()=>{
        if(state === null || id ===null){
            navigate('/')
        }
        
        const getNumber= () =>{
        var unique = new Date().valueOf()
		setImmNuber(String(unique).substring(8, 13))
        }
        getNumber()
    }, [])

    const goback = ()=>{
        history.back();
    }
    const handleSubmit = async e =>{
        try{
            inputs.patient_id = state?.id
            inputs.immunization_number = document.getElementById('immunization_number').value
            inputs.mother_name = document.getElementById('mother_name').value
            inputs.place_of_birth = document.getElementById('place_of_birth').value
            inputs.father_name = document.getElementById('father_name').value
            inputs.date_registered = document.getElementById('date_registered').value

            at_birth.fullname = document.getElementById('staff').value
            at_birth.weight = document.getElementById('weight').value + 'KG'
            at_birth.medications = document.getElementById('medications').value
            at_birth.createdAt = document.getElementById('createdDate').value

            other_children.sex = document.getElementById('sex').value
            other_children.year = document.getElementById('year').value
            other_children.state_of_health = document.getElementById('state_of_health').value
            other_children.country = document.getElementById('country').value

            inputs.is_wt_less_than_2_5kg = document.getElementById('is_wt_less_than_2_5kg').value
            inputs.is_baby_twin = document.getElementById('is_baby_twin').value
            inputs.is_baby_bottle_fed = document.getElementById('is_baby_bottle_fed').value
            inputs.does_family_need_support = document.getElementById('does_family_need_support').value
            inputs.are_siblings_under_weight = document.getElementById('are_siblings_under_weight').value
            inputs.need_extra_care = document.getElementById('need_extra_care').value
            inputs.reason_for_extra_care = document.getElementById('reason_for_extra_care').value
            inputs.staff_id = currentUser?.id
            inputs.status = document.getElementById('status').value

            inputs.at_birth = {staff: at_birth}
            inputs.other_children = other_children

            await app.post('/immunization/', inputs).then(res=>{
                showToastMessage('Record posted ', 'success')
                history.back();
            })

        }catch(err){
            showToastMessage(err, 'error')
        }

    }

    return(
        <CCard>
            <ImageUl id={state?.id} />
            <CCardBody>
               <p style={{textAlign:'right'}}><Chip  onClick={goback} label='Back'></Chip></p>
                
                <DocsExample add='Immunization'>
                       <CRow>
                        <CCol xl={6}><AiFillStar />
                            <label>Patient ID</label>
                            <div style={{backgroundColor:'white', fontWeight:'bold'}}>
                                {state?.hospital_id}
                        
                            </div>
                        </CCol>
                        <CCol xl={6}>
                            <AiFillLock />
                             <label>Immunization Number</label>
                            
                                <CFormInput style={{backgroundColor:'white', fontWeight:'bold'}} value={'IMM/' + immNumber} name='immunization_number' id='immunization_number' />
                            
                        </CCol>
                       </CRow>
                       <CRow>
                        <CCol xl={6}>
                            <label>Nother's Fulname</label>
                            <CFormInput name='mother_name' id='mother_name' />
                        </CCol>
                        <CCol xl={6}>
                            <label>Place of Birth</label>
                            <CFormInput name='place_of_birth' id='place_of_birth' />
                        </CCol>
                       </CRow>
                       <CRow>
                        <CCol xl={6}>
                            <label>Father's Fulname</label>
                            <CFormInput name='father_name' id='father_name' />
                        </CCol>
                        <CCol xl={6}>
                            <label>Date Registered</label>
                            <CFormInput name='date_registered' type='date' id='date_registered' />
                        </CCol>
                        </CRow>
                        <DocsExample add='Child at birth'>
                          <CRow>
                            <CCol xl={6}>
                                <label>weight at birth (KG)</label>
                                <CFormInput type='number' name="weight" id="weight" />
                            </CCol>
                            <CCol xl={6}>
                                <label>Medication</label>
                                <CFormInput name="medications" id="medications" />
                            </CCol>
                          </CRow>
                           <CRow>
                            <CCol xl={6}>
                                <label>Attended Staff</label>
                                <CFormInput name='staff' id='staff' />
                            </CCol>
                            <CCol xl={6}>
                                <label>Date Created</label>
                                <CFormInput name='createdDate' id='createdDate' type='date' />
                            </CCol>
                          </CRow>
                          <CRow>
                        <CCol xl={6}>
                            <label>Is baby Twin</label>
                            <CFormSelect name='is_baby_twin' id='is_baby_twin' >
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </CFormSelect>
                        </CCol>
                        <CCol xl={6}>
                    <label>Is baby weigh less 2.5kg</label>
                    <CFormSelect name='is_wt_less_than_2_5kg' id='is_wt_less_than_2_5kg' >
                        <option value={1}>Yes</option>
                        <option value={0}>No</option>
                    </CFormSelect>
                        </CCol>
                       </CRow>
                       <CRow>
                        <CCol xl={6}>
                            <label>is_baby_bottle_fed</label>
                            <CFormSelect name='is_baby_bottle_fed' id='is_baby_bottle_fed' >
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </CFormSelect>
                        </CCol>
                        <CCol xl={6}>
                            <label>does_family_need_support</label>
                            <CFormSelect name='does_family_need_support' id='does_family_need_support'>
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </CFormSelect>
                        </CCol>
                       </CRow>
                       <CRow>
                        <CCol xl={6}>
                            <label>are_siblings_under_weight</label>
                            <CFormSelect name='are_siblings_under_weight' id='are_siblings_under_weight'>
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </CFormSelect>
                        </CCol>
                        <CCol xl={6}>
                            <label>need_extra_care</label>
                            <CFormSelect name='need_extra_care' id='need_extra_care' >
                                <option value={1}>Yes</option>
                                <option value={0}>No</option>
                            </CFormSelect>
                        </CCol>
                       </CRow>
                       <CRow>
                        <CCol xl={6}>
                            <label>reason_for_extra_care</label>
                            <CFormInput name='reason_for_extra_care' id='reason_for_extra_care' />
                        </CCol>
                        <CCol xl={6}>
                            <label>status</label>
                            <CFormSelect name='status' id='status' >
                                <option value={'ONGOING'}>Ongoing</option>
                             
                            </CFormSelect>
                        </CCol>
                       </CRow>
                       
                        </DocsExample>
                        <DocsExample add='Last Baby Information'>
                            <CRow>
                                <CCol xl={6}>
                                    <label>Sex</label>
                                    <CFormSelect name='sex' id='sex'>
                                        <option>Male</option>
                                        <option>Female</option>
                                    </CFormSelect>
                                </CCol>
                                <CCol xl={6}>
                                    <label>Year</label>
                                    <CFormInput name='year' id='year' />
                                </CCol>
                            </CRow>
                             <CRow>
                                <CCol xl={6}>
                                    <label>State of Health</label>
                                    <CFormInput name='state_of_health' id='state_of_health' />
                                </CCol>
                                <CCol xl={6}>
                                    <label>Country of Health</label>
                                    <CFormInput name='country' id='country' />
                                </CCol>
                            </CRow>
                        </DocsExample>
                       
                       
                       <CRow>
                        <CCol xl={12}>
                       <br></br>
                       {id ==='false'? '':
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
                        </CCol>
                       
                       </CRow>
                </DocsExample>
            </CCardBody>
        </CCard>
    )
}
export default immunization