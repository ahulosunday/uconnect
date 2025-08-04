import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Button, Card, CardHeader, Chip, FormControl, FormControlLabel, FormLabel, MenuItem, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardFooter, CCardHeader, CCardText, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow } from '@coreui/react';
import { AuthContext } from '../../context/authContext';
import { DocsExample } from '../../components';
import DeleteIcon from '@mui/icons-material/Delete';
import Loadings from '../../components/loading';
import moment from 'moment';
import { FiPauseCircle } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';
import Menu from '@mui/material/Menu';
import { formatCurreny } from '../../components/formatCurrency';
import { AiFillApi } from 'react-icons/ai';

const NursingHome = () =>{
 const [samle, setSample] = useState([])
   const [loading, setLoading] = useState(false);
       
         const [visit, setVisit] = React.useState([]);
          const [open , setOpen] = useState(false)
      
       const [lga, setLga] = useState([])
       const [states, setstate] = useState([])
       const [dependant, setDataDependant] = useState([])
       const [country, setcountry] = useState([])
      
       const [data, setData] = useState([])
       const [dataHmo, setDataHmo] = useState([])
       const [patient_insurance_id, setpatient_insurance_id] = useState([])
        const state  = useLocation().state
       const {currentUser, permissions } = useContext(AuthContext);
       const navigate = useNavigate()
      const [value, setValue] = useState([])
     
      let {id } = useParams()
      const [patient_insure_id, setpatient_insure_id ] = useState(0)
      const [inputs, setInputs] = useState({

      })
    const handleChange = e =>{
        setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
    }


    useEffect(()=>{
        if(state ===null || id ===null){
            navigate('/')
        }
    if(!(permissions.indexOf("NURSE") > -1)){
        navigate('/')
    }
            const loadvisit = async e =>{
                        try{
                      await app.get(`/visits/get/${id}`).then(res=>{
                        setVisit(res.data)
                      })
                        }catch(err){
            
                        }
                      }
                      loadvisit()

    const patient = async(e)=>{
        try{
     await app.get(`/patient/${state?.id}`).then( async res=>{
      setData(res.data)
      setcountry(res.data.country.name)
      setLga(res.data.lga.name)
      setstate(res.data.state.name)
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
    
    const viewAdmission = async e =>{
        try{
        await app.get(`/getadmission/${state?.id}`).then(res=>{
            setValue(res.data)
        }) 
        }catch(err){
            showToastMessage(err, 'error')
        }
    }

viewAdmission()
 

    }, [])
  const triage = async (value, e )=>{
      await app.get(`/selectbyID/${value}`).then(res=>{
     navigate(`/triages/${value}`, {state: {id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: value, status: res.data.status}} )
   })
  }
  
    return(
        <CCard>
            <ImageUl id={state?.id} />
            <CCardHeader>
                 <Link to={`/triages/${id}`} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status}}><Chip size='small' label='Triage'  /></Link>
            {' '}
                  <Link to={`/triage/view/patient/1`} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status}}><Chip size='small' label='View Triage'  /></Link>
            {' '}
            <Link to={`/patient/details/antenatal/add`} state={{id: data.id, type: data.patient_type, name: data.complete_name, hospital_id: data.hospital_id, age: data.date_of_birth, visit_id: id, status: visit.status}}><Chip label='Ante-Natal'  ></Chip></Link> 
            {' '}
            <Link to={`/admission/${id}`} state={state}><Chip label='Admission'  ></Chip></Link> 
            {' '}
            {' '}
            
           
            <Link title='Transaction proceeds' to={`/at-birth/all`} state={{id: data?.id, type: data?.patient_type, name: data?.complete_name, hospital_id: data?.hospital_id, age: data?.date_of_birth, status: visit?.status}}><Chip size='small' label='Immunization' ></Chip></Link>
           </CCardHeader>
           
            <CCardBody>
                <DocsExample add='Admission Lists'>
                <CTable striped style={{fontFamily: 'cursive', fontSize: '12px'}}>
                    <CTableHead>
                        <CTableRow>
                            <CTableHeaderCell colSpan={5}></CTableHeaderCell>
                            <CTableHeaderCell >Ward</CTableHeaderCell>
                            <CTableHeaderCell>Bed</CTableHeaderCell>
                            <CTableHeaderCell>Discharge_status</CTableHeaderCell>
                            <CTableHeaderCell>Comment</CTableHeaderCell>
                            <CTableHeaderCell>Patient_Insurance</CTableHeaderCell>
                            <CTableHeaderCell >Date_admitted</CTableHeaderCell>
                            <CTableHeaderCell>AttendedBy</CTableHeaderCell>
                            <CTableHeaderCell>Date_Created</CTableHeaderCell>
                            <CTableHeaderCell>Date_Updated</CTableHeaderCell>

                        </CTableRow>
                    </CTableHead>
                    <CTableBody>
                        {value.length===0?'': value.map((item)=>(
                        <CTableRow>
                            <CTableHeaderCell>
                                <Link to={`/additionaltreatment/`} state={{state:data.id, Discharged: item.discharge_status, admission: item.id, status: state?.status }} title='Additional Treatment' >Medications</Link>
                            </CTableHeaderCell>
                            <CTableHeaderCell>
                                
                               <Link to={`/care/plan/`} state={{state:data.id, Discharged: item.discharge_status, admission: item.id, status: state?.status  }} title='Care Plans' >Cares</Link>
                          </CTableHeaderCell>
                          <CTableHeaderCell>
                            <Link to={`/observation/${item.id}`} state={{state:data.id, Discharged: item.discharge_status, status: state?.status  }} title='Observation' >Observation</Link>
                            </CTableHeaderCell>

                            

                            <CTableDataCell>
                                 <Link to={`/nursing-notes/${item.id}`} state={{state:data.id, Discharged: item.discharge_status, status: state?.status }} title='Nursing notes'>Nursing notes</Link>
                            </CTableDataCell>
                            <CTableDataCell>
                            <Link to={`/discharged/${item.id}`} state={{state:data.id, Discharged: item.discharge_status, status: state?.status  }} title='Discharged' style={{color:'red'}}>Discharge</Link>
                            </CTableDataCell>
                             <CTableHeaderCell><Chip label={item.ward?.name + ' ' + item.ward?.occupant_type} ></Chip></CTableHeaderCell>
                            <CTableDataCell>{item.bed?.code}-{item.bed?.bed_type}</CTableDataCell>
                            <CTableDataCell color={item.discharge_status === 'On Admission'? 'warning':'primary'}>{item.discharge_status}</CTableDataCell>
                            <CTableDataCell>{item.comment}</CTableDataCell>
                            <CTableDataCell>{item.patient_insurance_id===0? 'No':'Yes' }</CTableDataCell>
                            <CTableDataCell>{moment(item.date_admitted).format('lll')}</CTableDataCell>
                            <CTableDataCell>{item.user.email}</CTableDataCell>
                            <CTableDataCell>{moment(item.createdAt).format('lll')}</CTableDataCell>
                            <CTableDataCell>{moment(item.updatedAt).format('lll')}</CTableDataCell>
                        </CTableRow>
                          ))}
                    </CTableBody>
                </CTable>
                </DocsExample>
            </CCardBody>
        </CCard>
    )

}
export default NursingHome