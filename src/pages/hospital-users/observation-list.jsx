
import app from '../../helpers/axiosConfig'
import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Goback from "../../components/goback";
import ErrorMsg from "../errorMsg";
import { trackPromise } from 'react-promise-tracker';
import showToastMessage from '../../components/toast';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { Autocomplete, Chip, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, Switch, TextField, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { CCard, CCardBody, CCardHeader, CCol, CFormInput, CFormLabel, CFormSelect, CFormTextarea, CRow, CTable, CTableBody, CTableDataCell, CTableHead, CTableRow } from '@coreui/react';
import { DocsExample } from '../../components';
import validateForm from '../../components/validateForm';
import { AuthContext } from '../../context/authContext';
import moment from 'moment';
import { FiEdit } from 'react-icons/fi';
import ImageUl from '../../components/staticImage';

const Observation_list = () =>{
    
        const [data, setData] = useState([]);
        const [loading, setLoading]= useState(false)
        const {currentUser, permissions } = useContext(AuthContext);
        const navigate = useNavigate()
        const state  = useLocation().state
        const [ inputs, setInputs ] = useState({
           staff_id: currentUser?.id,
           department: currentUser?.department,
        })

    const handleChange = e =>{
            setInputs(prev =>({ ...prev, [e.target.name] : e.target.value}))
            
        }
    let { id } = useParams();
         
    useEffect( ()=>{
    if(!(permissions.indexOf("ADD_ANTENATAL_OBSERVATION") > -1)){
    navigate('/')
       }
      
  const loadView = async e =>{
    try{
     await app.get(`/observation/all/result/1/${state['id']}`).then(res=>{
      setData(res.data)
     })
    }catch(err){}
  }
  loadView()
  
    }, [permissions])
    const goback = ()=>{
      history.back();
    }
/*
    const handleView = async e => {
      
       navigate('', {state: {id: state['id'], type: state['type'], name: state['name'], hospital_id: state['hospital_id'], age: state['age'], visit_id: state['visit_id'], status: state['status'], oberv: e  }})

    }
    */
        return (
          <CCard>
            <ImageUl id={state['id']} />
          <CCardHeader><p><Chip label='Back' onClick={goback}></Chip></p></CCardHeader>
    <CTable>
      
               <CRow  >
             <CCol xs={12} style={{fontSize:'12px'}}>
            <CCard className="mb-12" >
              <CCardBody className='validateForm' style={{fontFamily:'cursive'}}>
               
                <DocsExample add='OBSERVATION'> 
              {(state['status'] === 'Ended')? '':  <Link  to={'/obser/observation/0'} state={state}><Chip size='small' label="Add New"></Chip></Link>}
<CTable striped style={{fontSize:'12px'}}>
  <CTableHead>
    <CTableRow>
      <CTableDataCell>Mother Condition</CTableDataCell>
      <CTableDataCell>Continuation Sheet</CTableDataCell>
      <CTableDataCell>Comments</CTableDataCell>
      <CTableDataCell>Attendedby</CTableDataCell>
      <CTableDataCell></CTableDataCell>
    </CTableRow>
  </CTableHead>

  <CTableBody>
   {
    data.map((item)=>{
      return(
        <CTableRow>
        <CTableDataCell>{item.mother_condition}</CTableDataCell>
        <CTableDataCell>{item.continuation_sheet}</CTableDataCell>
        <CTableDataCell>{item.doctor_comments}</CTableDataCell> 
        <CTableDataCell>{item.user.surname} {item.user.othername}</CTableDataCell>
        <CTableDataCell><Link to={'/obser/observation/'+ item.id} state={state}><FiEdit style={{cursor:'pointer'}} /></Link> </CTableDataCell>
      </CTableRow>
      )
    })
   }
  </CTableBody>
</CTable>
                </DocsExample>
                </CCardBody>
                </CCard>
                </CCol></CRow>
                </CTable>
                </CCard>
        )
    }
export default Observation_list
/*
router.post('/observation/add/', requireJsonContent, antenatal_observation.add)
router.put('/observation/updates/', requireJsonContent, antenatal_observation.updates)
router.delete('/observation/deletes/', requireJsonContent, antenatal_observation.deletes)
router.get('/observation/view/:patient_id', antenatal_observation.viewByPatientId)
router.get('/observation/1/one/:id', antenatal_observation.getOne)
router.get('/observation/1/:visit_id/0', antenatal_observation.getOneByVisit)
router.get('/observation/all/result/1/:patient_id', antenatal_observation.getAll )
*/